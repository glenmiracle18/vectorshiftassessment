// timerNode.js
// Timer/delay node demonstrating custom content rendering

import React from 'react';
import { Position } from 'reactflow';
import { createNodeType } from '../abstracted/BaseNode';

const timerNodeConfig = {
  title: 'Timer',
  description: 'Adds delay to pipeline execution',
  width: 200,
  height: 100,
  style: {
    backgroundColor: '#fff3e0',
    borderColor: '#f57c00'
  },
  fields: [
    {
      name: 'duration',
      type: 'number',
      defaultValue: 1000,
      min: 0,
      step: 100
    },
    {
      name: 'unit',
      type: 'select',
      defaultValue: 'ms',
      options: [
        { value: 'ms', label: 'Milliseconds' },
        { value: 's', label: 'Seconds' },
        { value: 'm', label: 'Minutes' }
      ]
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: 'trigger'
    },
    {
      type: 'source',
      position: Position.Right,
      id: 'delayed'
    }
  ],
  renderContent: (values, onChange) => (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
        <input
          type="number"
          value={values.duration}
          onChange={(e) => onChange('duration', e.target.value)}
          style={{ width: '60px', fontSize: '12px' }}
          min="0"
          step="100"
        />
        <select
          value={values.unit}
          onChange={(e) => onChange('unit', e.target.value)}
          style={{ fontSize: '12px' }}
        >
          <option value="ms">ms</option>
          <option value="s">s</option>
          <option value="m">m</option>
        </select>
      </div>
      <div style={{ fontSize: '10px', color: '#666', marginTop: '4px' }}>
        Delay: {values.duration} {values.unit}
      </div>
    </div>
  )
};

export const TimerNode = createNodeType(timerNodeConfig);