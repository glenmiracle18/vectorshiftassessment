// Styled toolbar component

import React from 'react';
import styled from 'styled-components';
import { theme } from '../styles/theme';
import { DraggableNode } from '../draggableNode';

const ToolbarContainer = styled.div`
  background: linear-gradient(135deg, ${theme.colors.primary[50]} 0%, white 100%);
  border: 1px solid ${theme.colors.secondary[200]};
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing[6]};
  margin: ${theme.spacing[4]};
  box-shadow: ${theme.shadows.lg};
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, 
      ${theme.colors.primary[500]} 0%, 
      ${theme.colors.secondary[300]} 50%, 
      ${theme.colors.primary[500]} 100%
    );
  }
`;

const ToolbarHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: ${theme.spacing[6]};
  
  h2 {
    font-size: ${theme.typography.fontSize['2xl']};
    font-weight: ${theme.typography.fontWeight.bold};
    color: ${theme.colors.secondary[800]};
    margin: 0;
    background: linear-gradient(135deg, ${theme.colors.primary[600]}, ${theme.colors.secondary[600]});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const NodeSection = styled.div`
  margin-bottom: ${theme.spacing[6]};
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const SectionTitle = styled.h3`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.secondary[700]};
  margin-bottom: ${theme.spacing[4]};
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
  
  &::before {
    content: '';
    width: 4px;
    height: 20px;
    border-radius: ${theme.borderRadius.full};
    background: ${props => props.color || theme.colors.primary[500]};
  }
`;

const NodeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: ${theme.spacing[3]};
  padding: ${theme.spacing[2]};
  background: rgba(255, 255, 255, 0.5);
  border-radius: ${theme.borderRadius.lg};
  border: 1px solid ${theme.colors.secondary[100]};
`;

const StyledDraggableNode = styled.div`
  .draggable-node {
    background: white;
    border: 2px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.lg};
    padding: ${theme.spacing[3]} ${theme.spacing[4]};
    text-align: center;
    font-weight: ${theme.typography.fontWeight.medium};
    color: ${theme.colors.secondary[700]};
    cursor: grab;
    transition: all ${theme.transitions.fast};
    position: relative;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, 
        transparent, 
        rgba(255, 255, 255, 0.8), 
        transparent
      );
      transition: left 0.5s;
    }

    &:hover {
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.md};
      border-color: ${theme.colors.primary[300]};
      color: ${theme.colors.primary[700]};
      
      &::before {
        left: 100%;
      }
    }

    &:active {
      cursor: grabbing;
      transform: translateY(0);
      box-shadow: ${theme.shadows.sm};
    }
  }
`;

// Node type colors for section titles
const sectionColors = {
  original: theme.colors.secondary[500],
  abstracted: theme.colors.primary[500],
  new: theme.colors.success[500]
};

export const StyledToolbar = () => {
  return (
    <ToolbarContainer>
      <ToolbarHeader>
        <h2>Node Palette</h2>
      </ToolbarHeader>
      
      <NodeSection>
        <SectionTitle color={sectionColors.original}>
          Original Nodes
        </SectionTitle>
        <NodeGrid>
          <StyledDraggableNode>
            <DraggableNode type='customInput' label='Input' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='llm' label='LLM' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='customOutput' label='Output' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='text' label='Text' />
          </StyledDraggableNode>
        </NodeGrid>
      </NodeSection>
      
      <NodeSection>
        <SectionTitle color={sectionColors.abstracted}>
          Abstracted Nodes
        </SectionTitle>
        <NodeGrid>
          <StyledDraggableNode>
            <DraggableNode type='customInputNew' label='Input v2' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='llmNew' label='LLM v2' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='customOutputNew' label='Output v2' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='textNew' label='Text v2' />
          </StyledDraggableNode>
        </NodeGrid>
      </NodeSection>
      
      <NodeSection>
        <SectionTitle color={sectionColors.new}>
          New Node Types
        </SectionTitle>
        <NodeGrid>
          <StyledDraggableNode>
            <DraggableNode type='math' label='Math' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='timer' label='Timer' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='filter' label='Filter' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='api' label='API Call' />
          </StyledDraggableNode>
          <StyledDraggableNode>
            <DraggableNode type='switch' label='Switch' />
          </StyledDraggableNode>
        </NodeGrid>
      </NodeSection>
    </ToolbarContainer>
  );
};