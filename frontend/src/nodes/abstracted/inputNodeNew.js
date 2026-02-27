// Input node component implementation

import { Position } from 'reactflow';
import { createNodeType } from './BaseNode';

const inputNodeConfig = {
  title: 'Input',
  width: 200,
  height: 80,
  fields: [
    {
      name: 'inputName',
      type: 'text',
      label: 'Name',
      defaultValue: 'input_',
      placeholder: 'Enter input name'
    },
    {
      name: 'inputType',
      type: 'select',
      label: 'Type',
      defaultValue: 'Text',
      options: [
        { value: 'Text', label: 'Text' },
        { value: 'File', label: 'File' }
      ]
    }
  ],
  handles: [
    {
      type: 'source',
      position: Position.Right,
      id: 'value'
    }
  ]
};

export const InputNodeNew = createNodeType(inputNodeConfig);