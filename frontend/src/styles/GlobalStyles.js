// GlobalStyles.js
// Global styling and CSS reset

import { createGlobalStyle } from 'styled-components';
import { theme } from './theme';

export const GlobalStyles = createGlobalStyle`
  /* CSS Reset and Base Styles */
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${theme.typography.fontFamily};
    font-size: ${theme.typography.fontSize.base};
    line-height: ${theme.typography.lineHeight.normal};
    color: ${theme.colors.secondary[800]};
    background-color: ${theme.colors.secondary[50]};
  }

  /* App container */
  #root {
    height: 100vh;
    display: flex;
    flex-direction: column;
  }

  /* ReactFlow specific global styles */
  .react-flow {
    background-color: ${theme.colors.secondary[50]};
  }

  .react-flow__background {
    background-color: ${theme.colors.secondary[50]};
  }

  .react-flow__controls {
    background-color: white;
    border: 1px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.lg};
    box-shadow: ${theme.shadows.md};
  }

  .react-flow__controls button {
    background-color: white;
    border: none;
    border-bottom: 1px solid ${theme.colors.secondary[200]};
    color: ${theme.colors.secondary[700]};
    transition: ${theme.transitions.fast};
  }

  .react-flow__controls button:hover {
    background-color: ${theme.colors.secondary[50]};
    color: ${theme.colors.primary[600]};
  }

  .react-flow__controls button:last-child {
    border-bottom: none;
  }

  .react-flow__minimap {
    background-color: white;
    border: 1px solid ${theme.colors.secondary[200]};
    border-radius: ${theme.borderRadius.lg};
    box-shadow: ${theme.shadows.md};
  }

  .react-flow__edge path {
    stroke: ${theme.colors.secondary[400]};
    stroke-width: 2;
  }

  .react-flow__edge.animated path {
    stroke-dasharray: 5;
    animation: dashdraw 0.5s linear infinite;
  }

  .react-flow__edge.selected path {
    stroke: ${theme.colors.primary[500]};
  }

  .react-flow__handle {
    width: 10px;
    height: 10px;
    border: 2px solid ${theme.colors.secondary[400]};
    background-color: white;
    border-radius: 50%;
    transition: ${theme.transitions.fast};
  }

  .react-flow__handle:hover {
    border-color: ${theme.colors.primary[500]};
    transform: scale(1.2);
  }

  .react-flow__handle.connecting {
    border-color: ${theme.colors.primary[500]};
    background-color: ${theme.colors.primary[500]};
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${theme.colors.secondary[100]};
    border-radius: ${theme.borderRadius.full};
  }

  ::-webkit-scrollbar-thumb {
    background: ${theme.colors.secondary[400]};
    border-radius: ${theme.borderRadius.full};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${theme.colors.secondary[500]};
  }

  /* Selection styles */
  ::selection {
    background-color: ${theme.colors.primary[100]};
    color: ${theme.colors.primary[900]};
  }

  /* Focus styles */
  button:focus,
  input:focus,
  select:focus,
  textarea:focus {
    outline: 2px solid ${theme.colors.primary[500]};
    outline-offset: 2px;
  }

  /* Animation keyframes */
  @keyframes dashdraw {
    from {
      stroke-dashoffset: 10;
    }
    to {
      stroke-dashoffset: 0;
    }
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  /* Utility classes */
  .fade-in {
    animation: fadeIn 0.3s ease-out;
  }

  .slide-in {
    animation: slideIn 0.3s ease-out;
  }
`;