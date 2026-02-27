// Main pipeline canvas component using ReactFlow

import React, { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';

// Import nodes
import { InputNode } from '../nodes/inputNode';
import { LLMNode } from '../nodes/llmNode';
import { OutputNode } from '../nodes/outputNode';
import { TextNode } from '../nodes/textNode';
import { InputNodeNew } from '../nodes/abstracted/inputNodeNew';
import { LLMNodeNew } from '../nodes/abstracted/llmNodeNew';
import { OutputNodeNew } from '../nodes/abstracted/outputNodeNew';
import { TextNodeNew } from '../nodes/abstracted/textNodeNew';
import { MathNode } from '../nodes/new-types/mathNode';
import { TimerNode } from '../nodes/new-types/timerNode';
import { FilterNode } from '../nodes/new-types/filterNode';
import { ApiNode } from '../nodes/new-types/apiNode';
import { SwitchNode } from '../nodes/new-types/switchNode';
import { EnhancedTextNode } from '../nodes/enhanced/EnhancedTextNode';

import 'reactflow/dist/style.css';
import '../styles/reactflow-custom.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  customInputNew: InputNodeNew,
  llmNew: LLMNodeNew,
  customOutputNew: OutputNodeNew,
  textNew: TextNodeNew,
  math: MathNode,
  timer: TimerNode,
  filter: FilterNode,
  api: ApiNode,
  switch: SwitchNode,
  enhancedText: EnhancedTextNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const CleanPipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect
  } = useStore(selector, shallow);

  const getInitNodeData = (nodeID, type) => {
    let nodeData = { id: nodeID, nodeType: `${type}` };
    return nodeData;
  };

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
        const type = appData?.nodeType;

        if (typeof type === 'undefined' || !type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: getInitNodeData(nodeID, type),
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div 
      ref={reactFlowWrapper}
      className="w-full h-full overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100/20 to-slate-50"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType='smoothstep'
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
          style: { strokeWidth: 2 }
        }}
        className="w-full h-full"
        style={{ backgroundColor: 'transparent' }}
      >
        <Background 
          color="hsl(var(--border))" 
          gap={gridSize} 
          size={1}
          variant="dots"
        />
        <Controls 
          showInteractive={false}
          className="bg-card/90 backdrop-blur-sm border border-border shadow-lg" 
        />
        <MiniMap 
          className="bg-card/90 backdrop-blur-sm border border-border shadow-lg"
          maskColor="hsl(var(--muted) / 0.8)"
        />
      </ReactFlow>
    </div>
  );
};