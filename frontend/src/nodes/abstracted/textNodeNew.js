// Text node component implementation

import { Position } from 'reactflow';
import { createNodeType } from './BaseNode';

const textNodeConfig = {
  title: 'Text',
  width: 200,
  height: 80,
  fields: [
    {
      name: 'text',
      type: 'text',
      label: 'Text',
      defaultValue: '{{input}}',
      placeholder: 'Enter text'
    }
  ],
  handles: [
    {
      type: 'source',
      position: Position.Right,
      id: 'output'
    }
  ]
};

export const TextNodeNew = createNodeType(textNodeConfig);