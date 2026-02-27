// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ width: '100%', fontSize: '14px', fontWeight: 'bold', marginBottom: '10px' }}>
                    Original Nodes
                </div>
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                
                <div style={{ width: '100%', fontSize: '14px', fontWeight: 'bold', marginTop: '15px', marginBottom: '10px' }}>
                    Abstracted Nodes
                </div>
                <DraggableNode type='customInputNew' label='Input v2' />
                <DraggableNode type='llmNew' label='LLM v2' />
                <DraggableNode type='customOutputNew' label='Output v2' />
                <DraggableNode type='textNew' label='Text v2' />
                
                <div style={{ width: '100%', fontSize: '14px', fontWeight: 'bold', marginTop: '15px', marginBottom: '10px' }}>
                    New Node Types
                </div>
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='timer' label='Timer' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='api' label='API Call' />
                <DraggableNode type='switch' label='Switch' />
            </div>
        </div>
    );
};
