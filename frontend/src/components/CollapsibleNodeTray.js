// Collapsible node palette component

import React, { useState } from 'react';
import { Card, CardContent } from './ui/Card';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { 
  ChevronDown, 
  ChevronRight, 
  ChevronLeft, 
  LayersIcon,
  InputIcon,
  OutputIcon,
  LLMIcon,
  TextIcon,
  MathIcon,
  TimerIcon,
  FilterIcon,
  ApiIcon,
  SwitchIcon,
  EnhancedTextIcon
} from './ui/Icons';
import { DraggableNode } from '../draggableNode';

const NodeCategory = ({ title, nodes, variant, defaultExpanded = false }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border-b border-border/30 last:border-b-0">
      <Button
        variant="ghost"
        className="w-full justify-between p-3 h-auto font-medium text-left hover:bg-accent/50"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">{title}</span>
          <Badge variant={variant} className="text-xs px-2 py-0.5">
            {nodes.length}
          </Badge>
        </div>
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        )}
      </Button>
      
      {isExpanded && (
        <div className="px-3 pb-3">
          <div className="grid grid-cols-1 gap-1.5">
            {nodes.map(({ type, label, icon: IconComponent }) => (
              <div
                key={type}
                className="rounded-lg border border-border/50 bg-white hover:bg-slate-50 p-3 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 p-2 rounded-lg bg-slate-100 border border-slate-200">
                    <IconComponent className="h-4 w-4 text-slate-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-700">
                      <DraggableNode type={type} label={label} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const CollapsibleNodeTray = () => {
  const [isMinimized, setIsMinimized] = useState(false);


  const originalNodes = [
    { type: 'customInput', label: 'Input', icon: InputIcon },
    { type: 'llm', label: 'LLM', icon: LLMIcon },
    { type: 'customOutput', label: 'Output', icon: OutputIcon },
    { type: 'text', label: 'Text', icon: TextIcon },
  ];

  const abstractedNodes = [
    { type: 'customInputNew', label: 'Input v2', icon: InputIcon },
    { type: 'llmNew', label: 'LLM v2', icon: LLMIcon },
    { type: 'customOutputNew', label: 'Output v2', icon: OutputIcon },
    { type: 'textNew', label: 'Text v2', icon: TextIcon },
  ];

  const newNodes = [
    { type: 'math', label: 'Math', icon: MathIcon },
    { type: 'timer', label: 'Timer', icon: TimerIcon },
    { type: 'filter', label: 'Filter', icon: FilterIcon },
    { type: 'api', label: 'API Call', icon: ApiIcon },
    { type: 'switch', label: 'Switch', icon: SwitchIcon },
    { type: 'enhancedText', label: 'Enhanced Text', icon: EnhancedTextIcon },
  ];

  if (isMinimized) {
    return (
      <div className="fixed left-4 top-4 z-50">
        <Button
          onClick={() => setIsMinimized(false)}
          className="h-12 w-12 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground"
          size="icon"
        >
          <LayersIcon className="h-5 w-5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed left-4 top-4 bottom-4 w-64 z-40 flex flex-col">
      <Card className="flex-1 shadow-xl border-0 bg-card/95 backdrop-blur-sm">
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="p-1.5 rounded-md bg-primary/10">
              <LayersIcon className="h-4 w-4 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-sm">Node Palette</h2>
              <p className="text-xs text-muted-foreground">Drag to canvas</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMinimized(true)}
            className="h-8 w-8 hover:bg-primary/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </div>
        
        <CardContent className="p-0 flex-1 overflow-y-auto max-h-[calc(100vh-200px)]">
          <NodeCategory
            title="Original Nodes"
            nodes={originalNodes}
            variant="secondary"
            defaultExpanded={false}
          />
          <NodeCategory
            title="Abstracted Nodes"
            nodes={abstractedNodes}
            variant="default"
            defaultExpanded={false}
          />
          <NodeCategory
            title="New Node Types"
            nodes={newNodes}
            variant="outline"
            defaultExpanded={true}
          />
        </CardContent>
      </Card>
    </div>
  );
};