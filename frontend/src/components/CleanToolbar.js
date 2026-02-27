// Toolbar component with node sections

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { DraggableNode } from '../draggableNode';

const NodeSection = ({ title, variant, nodes }) => (
  <div className="space-y-3">
    <div className="flex items-center gap-2">
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      <Badge variant={variant} className="text-xs">
        {nodes.length}
      </Badge>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {nodes.map(({ type, label }) => (
        <div
          key={type}
          className="group relative overflow-hidden rounded-md border border-border bg-card p-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
        >
          <DraggableNode type={type} label={label} />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500" />
        </div>
      ))}
    </div>
  </div>
);

export const CleanToolbar = () => {
  const originalNodes = [
    { type: 'customInput', label: 'Input' },
    { type: 'llm', label: 'LLM' },
    { type: 'customOutput', label: 'Output' },
    { type: 'text', label: 'Text' },
  ];

  const abstractedNodes = [
    { type: 'customInputNew', label: 'Input v2' },
    { type: 'llmNew', label: 'LLM v2' },
    { type: 'customOutputNew', label: 'Output v2' },
    { type: 'textNew', label: 'Text v2' },
  ];

  const newNodes = [
    { type: 'math', label: 'Math' },
    { type: 'timer', label: 'Timer' },
    { type: 'filter', label: 'Filter' },
    { type: 'api', label: 'API Call' },
    { type: 'switch', label: 'Switch' },
    { type: 'enhancedText', label: 'Enhanced Text' },
  ];

  return (
    <Card className="m-4 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          Node Palette
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <NodeSection
          title="Original Nodes"
          variant="secondary"
          nodes={originalNodes}
        />
        <NodeSection
          title="Abstracted Nodes"
          variant="default"
          nodes={abstractedNodes}
        />
        <NodeSection
          title="New Node Types"
          variant="outline"
          nodes={newNodes}
        />
      </CardContent>
    </Card>
  );
};