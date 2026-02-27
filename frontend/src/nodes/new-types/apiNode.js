// apiNode.js
// API call node demonstrating complex configuration and multiple field types

import { Position } from 'reactflow';
import { createNodeType } from '../abstracted/BaseNode';

const apiNodeConfig = {
  title: 'API Call',
  description: 'Makes HTTP requests to external APIs',
  width: 280,
  height: 160,
  style: {
    backgroundColor: '#e8f5e8',
    borderColor: '#388e3c'
  },
  fields: [
    {
      name: 'url',
      type: 'text',
      label: 'URL',
      defaultValue: 'https://api.example.com',
      placeholder: 'Enter API endpoint...'
    },
    {
      name: 'method',
      type: 'select',
      label: 'Method',
      defaultValue: 'GET',
      options: [
        { value: 'GET', label: 'GET' },
        { value: 'POST', label: 'POST' },
        { value: 'PUT', label: 'PUT' },
        { value: 'DELETE', label: 'DELETE' }
      ]
    },
    {
      name: 'timeout',
      type: 'number',
      label: 'Timeout (ms)',
      defaultValue: 5000,
      min: 1000,
      max: 30000,
      step: 1000
    },
    {
      name: 'headers',
      type: 'textarea',
      label: 'Headers (JSON)',
      defaultValue: '{"Content-Type": "application/json"}',
      placeholder: 'Enter headers as JSON...',
      style: {
        width: '100%',
        height: '30px',
        fontSize: '11px',
        resize: 'none'
      }
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'payload'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'response'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'error'
    }
  ]
};

export const ApiNode = createNodeType(apiNodeConfig);