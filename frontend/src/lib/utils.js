// Utility functions for CSS class management

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}