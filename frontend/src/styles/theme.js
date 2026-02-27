// theme.js
// Comprehensive design system for VectorShift pipeline builder

export const theme = {
  // Color Palette
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe', 
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9', // Main primary
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e'
    },
    secondary: {
      50: '#fafafa',
      100: '#f4f4f5',
      200: '#e4e4e7',
      300: '#d4d4d8',
      400: '#a1a1aa',
      500: '#71717a',
      600: '#52525b',
      700: '#3f3f46',
      800: '#27272a',
      900: '#18181b'
    },
    success: {
      50: '#f0fdf4',
      500: '#22c55e',
      700: '#15803d'
    },
    warning: {
      50: '#fffbeb',
      500: '#f59e0b',
      700: '#a16207'
    },
    error: {
      50: '#fef2f2',
      500: '#ef4444',
      700: '#b91c1c'
    },
    // Node type specific colors
    nodeTypes: {
      input: {
        bg: '#dbeafe',
        border: '#3b82f6',
        text: '#1e40af'
      },
      output: {
        bg: '#dcfce7',
        border: '#22c55e',
        text: '#166534'
      },
      llm: {
        bg: '#fef3c7',
        border: '#f59e0b',
        text: '#92400e'
      },
      text: {
        bg: '#f3e8ff',
        border: '#8b5cf6',
        text: '#6b21a8'
      },
      math: {
        bg: '#e3f2fd',
        border: '#1976d2',
        text: '#0d47a1'
      },
      timer: {
        bg: '#fff3e0',
        border: '#f57c00',
        text: '#e65100'
      },
      filter: {
        bg: '#f3e5f5',
        border: '#7b1fa2',
        text: '#4a148c'
      },
      api: {
        bg: '#e8f5e8',
        border: '#388e3c',
        text: '#1b5e20'
      },
      switch: {
        bg: '#fff8e1',
        border: '#ffa000',
        text: '#ff6f00'
      }
    }
  },

  // Typography
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem' // 30px
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75
    }
  },

  // Spacing
  spacing: {
    0: '0',
    1: '0.25rem',  // 4px
    2: '0.5rem',   // 8px
    3: '0.75rem',  // 12px
    4: '1rem',     // 16px
    5: '1.25rem',  // 20px
    6: '1.5rem',   // 24px
    8: '2rem',     // 32px
    10: '2.5rem',  // 40px
    12: '3rem',    // 48px
    16: '4rem',    // 64px
    20: '5rem',    // 80px
    24: '6rem'     // 96px
  },

  // Border Radius
  borderRadius: {
    none: '0',
    sm: '0.125rem',   // 2px
    base: '0.25rem',  // 4px
    md: '0.375rem',   // 6px
    lg: '0.5rem',     // 8px
    xl: '0.75rem',    // 12px
    '2xl': '1rem',    // 16px
    full: '9999px'
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)'
  },

  // Transitions
  transitions: {
    fast: '150ms ease-in-out',
    normal: '300ms ease-in-out',
    slow: '500ms ease-in-out'
  },

  // Z-index
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modal: 1040,
    popover: 1050,
    tooltip: 1060
  },

  // Component specific styles
  components: {
    node: {
      minWidth: '180px',
      minHeight: '60px',
      padding: '12px',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderRadius: '8px',
      background: 'white',
      fontSize: '14px',
      fontWeight: 500,
      transition: 'all 150ms ease-in-out',
      hover: {
        transform: 'translateY(-1px)',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
      },
      selected: {
        borderWidth: '3px',
        boxShadow: '0 0 0 1px rgb(59 130 246 / 0.5)'
      }
    },
    button: {
      padding: '8px 16px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: 500,
      transition: 'all 150ms ease-in-out',
      cursor: 'pointer',
      border: 'none',
      outline: 'none',
      primary: {
        background: '#0ea5e9',
        color: 'white',
        hover: {
          background: '#0284c7'
        }
      },
      secondary: {
        background: '#f4f4f5',
        color: '#3f3f46',
        border: '1px solid #e4e4e7',
        hover: {
          background: '#e4e4e7'
        }
      }
    },
    input: {
      padding: '6px 10px',
      borderRadius: '4px',
      border: '1px solid #d4d4d8',
      fontSize: '14px',
      transition: 'border-color 150ms ease-in-out',
      focus: {
        borderColor: '#0ea5e9',
        outline: 'none',
        boxShadow: '0 0 0 2px rgb(14 165 233 / 0.1)'
      }
    },
    toolbar: {
      background: '#fafafa',
      border: '1px solid #e4e4e7',
      borderRadius: '8px',
      padding: '16px'
    }
  }
};

// Utility functions for theme usage
export const getNodeTheme = (nodeType) => {
  return theme.colors.nodeTypes[nodeType] || theme.colors.nodeTypes.text;
};

export const rgba = (color, alpha) => {
  // Simple rgba converter for hex colors
  const hex = color.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};