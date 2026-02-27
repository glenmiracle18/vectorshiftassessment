// filterNode.js
// Data filter node demonstrating multiple inputs/outputs and textarea usage

import { Position } from 'reactflow';
import { createNodeType } from '../abstracted/BaseNode';

const filterNodeConfig = {
  title: 'Filter',
  description: 'Filters data based on conditions',
  width: 250,
  height: 140,
  style: {
    backgroundColor: '#f3e5f5',
    borderColor: '#7b1fa2'
  },
  fields: [
    {
      name: 'condition',
      type: 'textarea',
      label: 'Filter Condition',
      defaultValue: 'item > 0',
      placeholder: 'Enter JavaScript condition...',
      style: {
        width: '100%',
        height: '40px',
        fontSize: '12px',
        resize: 'none'
      }
    },
    {
      name: 'mode',
      type: 'select',
      label: 'Mode',
      defaultValue: 'include',
      options: [
        { value: 'include', label: 'Include matching' },
        { value: 'exclude', label: 'Exclude matching' }
      ]
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'data'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'filtered'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'rejected'
    }
  ]
};

export const FilterNode = createNodeType(filterNodeConfig);