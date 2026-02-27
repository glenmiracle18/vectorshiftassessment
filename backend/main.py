from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import json

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PipelineNode(BaseModel):
    id: str
    type: str
    position: Dict[str, float]
    data: Dict[str, Any]

class PipelineEdge(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: str = None
    targetHandle: str = None

class PipelineData(BaseModel):
    nodes: List[PipelineNode]
    edges: List[PipelineEdge]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def validate_dag(nodes: List[PipelineNode], edges: List[PipelineEdge]) -> Dict[str, Any]:
    """
    Validate that the pipeline forms a valid DAG (Directed Acyclic Graph)
    """
    if not nodes:
        return {'is_dag': False, 'reason': 'No nodes in pipeline'}
    
    # Create adjacency list
    graph = {node.id: [] for node in nodes}
    node_ids = {node.id for node in nodes}
    
    # Build graph from edges and validate edge references
    for edge in edges:
        if edge.source not in node_ids:
            return {'is_dag': False, 'reason': f'Edge references non-existent source node: {edge.source}'}
        if edge.target not in node_ids:
            return {'is_dag': False, 'reason': f'Edge references non-existent target node: {edge.target}'}
        
        graph[edge.source].append(edge.target)
    
    # Check for cycles using DFS
    visited = set()
    rec_stack = set()
    
    def has_cycle(node):
        if node in rec_stack:
            return True
        if node in visited:
            return False
        
        visited.add(node)
        rec_stack.add(node)
        
        for neighbor in graph[node]:
            if has_cycle(neighbor):
                return True
        
        rec_stack.remove(node)
        return False
    
    for node_id in graph:
        if node_id not in visited:
            if has_cycle(node_id):
                return {'is_dag': False, 'reason': 'Pipeline contains cycles'}
    
    # Calculate some metrics
    total_nodes = len(nodes)
    total_edges = len(edges)
    
    # Find source and sink nodes
    sources = [node.id for node in nodes if not any(edge.target == node.id for edge in edges)]
    sinks = [node.id for node in nodes if not any(edge.source == node.id for edge in edges)]
    
    return {
        'is_dag': True,
        'num_nodes': total_nodes,
        'num_edges': total_edges,
        'source_nodes': sources,
        'sink_nodes': sinks,
        'reason': 'Valid DAG'
    }

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    """
    Parse and validate a pipeline
    """
    try:
        # Validate DAG structure
        validation_result = validate_dag(pipeline.nodes, pipeline.edges)
        
        if not validation_result['is_dag']:
            raise HTTPException(
                status_code=400, 
                detail=f"Invalid pipeline: {validation_result['reason']}"
            )
        
        # Analyze node types
        node_types = {}
        for node in pipeline.nodes:
            node_type = node.type
            if node_type not in node_types:
                node_types[node_type] = 0
            node_types[node_type] += 1
        
        response = {
            'status': 'success',
            'message': 'Pipeline parsed and validated successfully',
            'validation': validation_result,
            'analysis': {
                'node_types': node_types,
                'total_nodes': len(pipeline.nodes),
                'total_edges': len(pipeline.edges)
            },
            'pipeline_summary': {
                'has_input_nodes': any(node.type in ['customInput', 'customInputNew'] for node in pipeline.nodes),
                'has_output_nodes': any(node.type in ['customOutput', 'customOutputNew'] for node in pipeline.nodes),
                'has_llm_nodes': any(node.type in ['llm', 'llmNew'] for node in pipeline.nodes),
            }
        }
        
        return response
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error parsing pipeline: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
