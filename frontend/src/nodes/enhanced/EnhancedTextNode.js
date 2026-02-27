// Enhanced text node component with variable detection support

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../../store';
import { cn } from '../../lib/utils';
import { Textarea } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';

// Regex to match variable syntax
const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const EnhancedTextNode = ({ id, data, selected = false }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [dimensions] = useState({ width: 280, height: 200 }); // Fixed dimensions
  const textareaRef = useRef(null);
  const updateNodeField = useStore((state) => state.updateNodeField);

  // Fixed dimensions

  // Detect variables in text
  const detectVariables = useCallback((inputText) => {
    const matches = [...inputText.matchAll(VARIABLE_REGEX)];
    const detectedVars = matches.map(match => match[1]).filter((v, i, arr) => arr.indexOf(v) === i);
    return detectedVars;
  }, []);

  // Handle text changes
  const handleTextChange = useCallback((e) => {
    const newText = e.target.value;
    setText(newText);
    
    // Update store
    updateNodeField(id, 'text', newText);
    
    // Detect variables
    const newVariables = detectVariables(newText);
    setVariables(newVariables);
  }, [id, updateNodeField, detectVariables]);

  // Initialize variables
  useEffect(() => {
    const initialVariables = detectVariables(text);
    setVariables(initialVariables);
  }, [text, detectVariables]);

  // Render dynamic handles for variables
  const renderVariableHandles = () => {
    return variables.map((variable, index) => {
      const handleId = `${id}-${variable}`;
      const topPosition = `${((index + 1) * 100) / (variables.length + 1)}%`;
      
      return (
        <Handle
          key={handleId}
          type="target"
          position={Position.Left}
          id={handleId}
          style={{ top: topPosition }}
          className="w-3 h-3 border-2 border-background bg-purple-400 hover:bg-purple-500"
        />
      );
    });
  };

  return (
    <div 
      className={cn(
        "relative overflow-hidden rounded-lg border-2 bg-purple-50 border-purple-200 hover:border-purple-300 p-3 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
        selected && "ring-2 ring-primary ring-offset-2"
      )}
      style={{ 
        width: dimensions.width, 
        height: dimensions.height
      }}
    >
      {/* Variable handles */}
      {renderVariableHandles()}
      
      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        className="w-3 h-3 border-2 border-background bg-purple-400 hover:bg-purple-500"
      />
      
      {/* Header with variable count */}
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
          Enhanced Text
          {variables.length > 0 && (
            <Badge variant="text" className="text-xs">
              {variables.length} var{variables.length !== 1 ? 's' : ''}
            </Badge>
          )}
        </h3>
        <Badge variant="text" className="text-xs">
          text
        </Badge>
      </div>
      
      {/* Variable list - only show first few to prevent overflow */}
      {variables.length > 0 && (
        <div className="mb-2">
          <div className="text-xs text-purple-600 font-medium mb-1">Variables:</div>
          <div className="flex flex-wrap gap-1 max-h-8 overflow-hidden">
            {variables.slice(0, 3).map((variable) => (
              <span key={variable} className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                {variable}
              </span>
            ))}
            {variables.length > 3 && (
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded">
                +{variables.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
      
      {/* Fixed-size scrollable textarea */}
      <Textarea
        ref={textareaRef}
        value={text}
        onChange={handleTextChange}
        placeholder="Enter text with variables like {{input}}"
        className="text-xs resize-none border-purple-200 focus:border-purple-400 bg-white/50 overflow-y-auto"
        style={{ 
          height: `${dimensions.height - (variables.length > 0 ? 90 : 64)}px`, // Fixed height based on container
          width: '100%'
        }}
      />
      
      {/* Resize indicator */}
      <div className="absolute bottom-1 right-1 w-2 h-2 bg-purple-300 rounded-tl-sm opacity-50" />
    </div>
  );
};