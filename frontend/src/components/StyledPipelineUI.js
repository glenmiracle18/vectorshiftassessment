// Styled pipeline canvas component

import React, { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import styled from 'styled-components';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';
import { theme } from '../styles/theme';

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

import 'reactflow/dist/style.css';

const CanvasContainer = styled.div`
  flex: 1;
  height: 100%;
  background: linear-gradient(135deg, ${theme.colors.secondary[50]} 0%, #f8fafc 100%);
  border-radius: ${theme.borderRadius.xl};
  margin: 0 ${theme.spacing[4]} ${theme.spacing[4]} ${theme.spacing[4]};
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 50%, rgba(14, 165, 233, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 40% 80%, rgba(34, 197, 94, 0.05) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const StyledReactFlow = styled(ReactFlow)`
  .react-flow__background {
    background-color: transparent;
  }
  
  .react-flow__controls {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border: 1px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.xl};
    box-shadow: ${theme.shadows.lg};
    
    button {
      background: transparent;
      border: none;
      border-bottom: 1px solid ${theme.colors.secondary[100]};
      color: ${theme.colors.secondary[600]};
      font-size: 16px;
      padding: 8px;
      transition: all ${theme.transitions.fast};
      
      &:hover {
        background: ${theme.colors.primary[50]};
        color: ${theme.colors.primary[600]};
        transform: scale(1.05);
      }
      
      &:last-child {
        border-bottom: none;
      }
    }
  }
  
  .react-flow__minimap {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border: 1px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.lg};
    box-shadow: ${theme.shadows.md};
    
    .react-flow__minimap-mask {
      fill: ${theme.colors.primary[100]};
      stroke: ${theme.colors.primary[500]};
      stroke-width: 2;
    }
    
    .react-flow__minimap-node {
      fill: ${theme.colors.secondary[300]};
      stroke: ${theme.colors.secondary[400]};
      
      &[data-testid*="input"] {
        fill: ${theme.colors.nodeTypes.input.bg};
      }
      
      &[data-testid*="output"] {
        fill: ${theme.colors.nodeTypes.output.bg};
      }
      
      &[data-testid*="llm"] {
        fill: ${theme.colors.nodeTypes.llm.bg};
      }
      
      &[data-testid*="text"] {
        fill: ${theme.colors.nodeTypes.text.bg};
      }
    }
  }
  
  .react-flow__edge {
    path {
      stroke: ${theme.colors.secondary[400]};
      stroke-width: 2;
      transition: all ${theme.transitions.fast};
    }
    
    &.animated path {
      stroke-dasharray: 8, 4;
      animation: dash 1s linear infinite;
    }
    
    &.selected path,
    &:hover path {
      stroke: ${theme.colors.primary[500]};
      stroke-width: 3;
      filter: drop-shadow(0 0 6px ${theme.colors.primary[200]});
    }
    
    .react-flow__edge-text {
      fill: ${theme.colors.secondary[600]};
      font-size: 12px;
      font-weight: 500;
    }
  }
  
  .react-flow__handle {
    width: 12px;
    height: 12px;
    border: 3px solid white;
    background: ${theme.colors.secondary[400]};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: all ${theme.transitions.fast};
    
    &.react-flow__handle-top,
    &.react-flow__handle-bottom {
      border-radius: ${theme.borderRadius.sm};
    }
    
    &:hover {
      background: ${theme.colors.primary[500]};
      transform: scale(1.3);
      box-shadow: 0 0 0 4px ${theme.colors.primary[100]};
    }
    
    &.connecting {
      background: ${theme.colors.primary[500]};
      transform: scale(1.2);
    }
  }
  
  .react-flow__connection-line {
    stroke: ${theme.colors.primary[500]};
    stroke-width: 2;
    stroke-dasharray: 8, 4;
  }
  
  .react-flow__node {
    &.selected {
      .react-flow__handle {
        background: ${theme.colors.primary[500]};
      }
    }
  }

  @keyframes dash {
    to {
      stroke-dashoffset: -12;
    }
  }
`;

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

export const StyledPipelineUI = () => {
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
    <CanvasContainer ref={reactFlowWrapper}>
      <StyledReactFlow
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
      >
        <Background 
          color={theme.colors.secondary[300]} 
          gap={gridSize} 
          size={1}
          variant="dots"
        />
        <Controls showInteractive={false} />
        <MiniMap 
          nodeStrokeColor={(n) => {
            const nodeType = n.type?.replace(/New$/, '').replace(/custom/, '');
            return theme.colors.nodeTypes[nodeType]?.border || theme.colors.secondary[400];
          }}
          nodeColor={(n) => {
            const nodeType = n.type?.replace(/New$/, '').replace(/custom/, '');
            return theme.colors.nodeTypes[nodeType]?.bg || theme.colors.secondary[200];
          }}
          maskColor="rgba(255, 255, 255, 0.8)"
        />
      </StyledReactFlow>
    </CanvasContainer>
  );
};