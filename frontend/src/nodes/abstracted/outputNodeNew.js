// Output node component implementation

import { Position } from 'reactflow';
import { createNodeType } from './BaseNode';

const outputNodeConfig = {
  title: 'Output',
  width: 200,
  height: 80,
  fields: [
    {
      name: 'outputName',
      type: 'text',
      label: 'Name',
      defaultValue: 'output_',
      placeholder: 'Enter output name'
    },
    {
      name: 'outputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'Image', label: 'Image' }
      ]
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'value'
    }
  ]
};

export const OutputNodeNew = createNodeType(outputNodeConfig);