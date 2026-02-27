// mathNode.js
// Mathematical operation node demonstrating field variety and custom rendering

import { Position } from 'reactflow';
import { createNodeType } from '../abstracted/BaseNode';

const mathNodeConfig = {
  title: 'Math',
  description: 'Performs mathematical operations',
  width: 220,
  height: 120,
  style: {
    backgroundColor: '#e3f2fd',
    borderColor: '#1976d2'
  },
  fields: [
    {
      name: 'operation',
      type: 'select',
      label: 'Operation',
      defaultValue: 'add',
      options: [
        { value: 'add', label: 'Addition (+)' },
        { value: 'subtract', label: 'Subtraction (-)' },
        { value: 'multiply', label: 'Multiplication (×)' },
        { value: 'divide', label: 'Division (÷)' },
        { value: 'power', label: 'Power (^)' }
      ]
    },
    {
      name: 'precision',
      type: 'number',
      label: 'Decimal Places',
      defaultValue: 2,
      min: 0,
      max: 10
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'a'
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'b'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'result'
    }
  ]
};

export const MathNode = createNodeType(mathNodeConfig);