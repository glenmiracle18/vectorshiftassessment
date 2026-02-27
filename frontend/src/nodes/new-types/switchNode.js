// switchNode.js
// Conditional switch node demonstrating dynamic handles and complex routing

import React from 'react';
import { Position } from 'reactflow';
import { createNodeType } from '../abstracted/BaseNode';

const switchNodeConfig = {
  title: 'Switch',
  description: 'Routes data based on conditions',
  width: 200,
  height: 140,
  style: {
    backgroundColor: '#fff8e1',
    borderColor: '#ffa000'
  },
  fields: [
    {
      name: 'cases',
      type: 'number',
      defaultValue: 3,
      min: 2,
      max: 6
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'input'
    },
    {
      type: 'target',
      position: Position.Left,
      id: 'condition'
    },
    // Dynamic source handles based on cases count
    {
      type: 'source',
      position: Position.Right,
      id: 'case1'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'case2'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'case3'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'default'
    }
  ],
  renderContent: (values, onChange) => {
    const caseCount = parseInt(values.cases) || 3;
    
    return (
      <div>
        <div style={{ marginBottom: '8px' }}>
          <label style={{ fontSize: '12px', display: 'block' }}>Cases:</label>
          <input
            type="number"
            value={values.cases}
            onChange={(e) => onChange('cases', e.target.value)}
            min="2"
            max="6"
            style={{ width: '50px', fontSize: '12px' }}
          />
        </div>
        <div style={{ fontSize: '10px', color: '#666' }}>
          {Array.from({ length: caseCount }, (_, i) => (
            <div key={i}>Case {i + 1}</div>
          ))}
          <div>Default</div>
        </div>
      </div>
    );
  }
};

export const SwitchNode = createNodeType(switchNodeConfig);