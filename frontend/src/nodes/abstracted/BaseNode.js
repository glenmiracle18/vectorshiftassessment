// Base node component with shared functionality and configuration

import React, { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { cn } from '../../lib/utils';
import { Input, Textarea, Select } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';

// Node type color mapping for Tailwind classes
const nodeTypeStyles = {
  input: {
    container: "bg-blue-50 border-blue-200 hover:border-blue-300",
    badge: "input"
  },
  customInput: {
    container: "bg-blue-50 border-blue-200 hover:border-blue-300",
    badge: "input"
  },
  output: {
    container: "bg-green-50 border-green-200 hover:border-green-300",
    badge: "output"
  },
  customOutput: {
    container: "bg-green-50 border-green-200 hover:border-green-300",
    badge: "output"
  },
  llm: {
    container: "bg-amber-50 border-amber-200 hover:border-amber-300",
    badge: "llm"
  },
  text: {
    container: "bg-purple-50 border-purple-200 hover:border-purple-300",
    badge: "text"
  },
  math: {
    container: "bg-sky-50 border-sky-200 hover:border-sky-300",
    badge: "math"
  },
  timer: {
    container: "bg-orange-50 border-orange-200 hover:border-orange-300",
    badge: "timer"
  },
  filter: {
    container: "bg-pink-50 border-pink-200 hover:border-pink-300",
    badge: "filter"
  },
  api: {
    container: "bg-emerald-50 border-emerald-200 hover:border-emerald-300",
    badge: "api"
  },
  switch: {
    container: "bg-yellow-50 border-yellow-200 hover:border-yellow-300",
    badge: "switch"
  }
};

export const BaseNode = ({ 
  id, 
  data, 
  config = {},
  selected = false
}) => {
  const {
    title = 'Node',
    description = '',
    width = 200,
    height = 80,
    nodeType = 'text',
    fields = [],
    handles = [],
    renderContent,
    onFieldChange
  } = config;
  
  const nodeStyles = nodeTypeStyles[nodeType] || nodeTypeStyles.text;

  // Initialize state for all fields
  const [fieldValues, setFieldValues] = useState(() => {
    const initialValues = {};
    fields.forEach(field => {
      initialValues[field.name] = data?.[field.name] || field.defaultValue || '';
    });
    return initialValues;
  });

  const handleFieldChange = (fieldName, value) => {
    setFieldValues(prev => ({
      ...prev,
      [fieldName]: value
    }));
    
    if (onFieldChange) {
      onFieldChange(fieldName, value, id);
    }
  };

  const renderField = (field) => {
    const value = fieldValues[field.name];
    
    switch (field.type) {
      case 'text':
        return (
          <Input
            key={field.name}
            type="text"
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            className="h-8 text-xs"
          />
        );
      
      case 'textarea':
        return (
          <Textarea
            key={field.name}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            className="min-h-[60px] text-xs resize-none"
          />
        );
      
      case 'select':
        return (
          <Select
            key={field.name}
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            className="h-8 text-xs"
          >
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        );
      
      case 'number':
        return (
          <Input
            key={field.name}
            type="number"
            value={value}
            onChange={(e) => handleFieldChange(field.name, e.target.value)}
            min={field.min}
            max={field.max}
            step={field.step}
            className="h-8 text-xs"
          />
        );
      
      default:
        return null;
    }
  };

  const renderHandle = (handle, index) => {
    const handleStyle = handle.style || {};
    if (handle.position === Position.Left && handles.filter(h => h.position === Position.Left).length > 1) {
      const leftHandles = handles.filter(h => h.position === Position.Left);
      const leftIndex = leftHandles.indexOf(handle);
      handleStyle.top = `${((leftIndex + 1) * 100) / (leftHandles.length + 1)}%`;
    }
    if (handle.position === Position.Right && handles.filter(h => h.position === Position.Right).length > 1) {
      const rightHandles = handles.filter(h => h.position === Position.Right);
      const rightIndex = rightHandles.indexOf(handle);
      handleStyle.top = `${((rightIndex + 1) * 100) / (rightHandles.length + 1)}%`;
    }

    return (
      <Handle
        key={`${handle.type}-${handle.id || index}`}
        type={handle.type}
        position={handle.position}
        id={`${id}-${handle.id || handle.type}`}
        style={handleStyle}
      />
    );
  };

  return (
    <div 
      className={cn(
        "relative overflow-hidden rounded-lg border-2 bg-background p-3 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        nodeStyles.container,
        selected && "ring-2 ring-primary ring-offset-2"
      )}
      style={{ minWidth: width, minHeight: height }}
    >
      {/* Render handles */}
      {handles.map((handle, index) => renderHandle(handle, index))}
      
      {/* Node header with badge */}
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <Badge variant={nodeStyles.badge} className="text-xs">
          {nodeType.replace(/^custom/, '')}
        </Badge>
      </div>
      
      {/* Description */}
      {description && (
        <p className="mb-3 text-xs text-muted-foreground leading-tight">
          {description}
        </p>
      )}
      
      {/* Custom content renderer */}
      {renderContent && renderContent(fieldValues, handleFieldChange)}
      
      {/* Default field renderer */}
      {!renderContent && (
        <div className="space-y-2">
          {fields.map(field => (
            <div key={field.name}>
              {field.label && (
                <label className="mb-1 block text-xs font-medium text-foreground">
                  {field.label}
                </label>
              )}
              {renderField(field)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Higher-order component to create specific node types
export const createNodeType = (nodeConfig) => {
  return (props) => <BaseNode {...props} config={nodeConfig} />;
};