// Badge component with styled variants

import React from 'react';
import { cn } from '../../lib/utils';

const badgeVariants = {
  default: "bg-primary hover:bg-primary/80 text-primary-foreground",
  secondary: "bg-secondary hover:bg-secondary/80 text-secondary-foreground",
  destructive: "bg-destructive hover:bg-destructive/80 text-destructive-foreground",
  outline: "text-foreground border border-input hover:bg-accent hover:text-accent-foreground",
  // Node type specific variants
  input: "bg-blue-100 text-blue-800 border-blue-200",
  output: "bg-green-100 text-green-800 border-green-200",
  llm: "bg-amber-100 text-amber-800 border-amber-200",
  text: "bg-purple-100 text-purple-800 border-purple-200",
  math: "bg-sky-100 text-sky-800 border-sky-200",
  timer: "bg-orange-100 text-orange-800 border-orange-200",
  filter: "bg-pink-100 text-pink-800 border-pink-200",
  api: "bg-emerald-100 text-emerald-800 border-emerald-200",
  switch: "bg-yellow-100 text-yellow-800 border-yellow-200",
};

export const Badge = React.forwardRef(({ className, variant = "default", ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        badgeVariants[variant],
        className
      )}
      {...props}
    />
  );
});
Badge.displayName = "Badge";