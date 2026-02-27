// StyledSubmitButton.js
// Professional submit button component

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { theme } from '../styles/theme';

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 ${theme.colors.primary[300]};
  }
  70% {
    box-shadow: 0 0 0 10px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${theme.spacing[6]};
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-top: 1px solid ${theme.colors.secondary[200]};
  margin: 0 ${theme.spacing[4]} ${theme.spacing[4]} ${theme.spacing[4]};
  border-radius: ${theme.borderRadius.xl};
  box-shadow: ${theme.shadows.lg};
`;

const SubmitButton = styled.button`
  position: relative;
  background: linear-gradient(135deg, ${theme.colors.primary[600]} 0%, ${theme.colors.primary[500]} 100%);
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing[4]} ${theme.spacing[8]};
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  font-family: ${theme.typography.fontFamily};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  box-shadow: ${theme.shadows.md};
  min-width: 200px;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -200%;
    width: 200%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transition: left 0.5s;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.xl};
    background: linear-gradient(135deg, ${theme.colors.primary[700]} 0%, ${theme.colors.primary[600]} 100%);
    animation: ${pulse} 2s infinite;
    
    &::before {
      left: 200%;
    }
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: ${theme.shadows.md};
  }
  
  &:focus {
    outline: none;
    box-shadow: ${theme.shadows.xl}, 0 0 0 3px ${theme.colors.primary[200]};
  }
  
  &:disabled {
    background: ${theme.colors.secondary[300]};
    cursor: not-allowed;
    transform: none;
    box-shadow: ${theme.shadows.sm};
    animation: none;
    
    &::before {
      display: none;
    }
  }
`;

const ButtonText = styled.span`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: ${theme.spacing[2]};
`;

const ButtonIcon = styled.div`
  width: 20px;
  height: 20px;
  border: 2px solid currentColor;
  border-radius: ${theme.borderRadius.sm};
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 6px;
    height: 10px;
    border: solid currentColor;
    border-width: 0 2px 2px 0;
    transform: translate(-50%, -60%) rotate(45deg);
  }
`;

export const StyledSubmitButton = ({ onClick, disabled = false, loading = false }) => {
  return (
    <ButtonContainer>
      <SubmitButton onClick={onClick} disabled={disabled || loading}>
        <ButtonText>
          {loading ? 'Processing...' : 'Submit Pipeline'}
          <ButtonIcon />
        </ButtonText>
      </SubmitButton>
    </ButtonContainer>
  );
};