// Language model node component implementation

import { Position } from 'reactflow';
import { createNodeType } from './BaseNode';

const llmNodeConfig = {
  title: 'LLM',
  description: 'This is a LLM.',
  width: 200,
  height: 80,
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'system'
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'prompt'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'response'
    }
  ]
};

export const LLMNodeNew = createNodeType(llmNodeConfig);