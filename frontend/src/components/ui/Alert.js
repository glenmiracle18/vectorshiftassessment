import React from 'react';

const alertVariants = {
  default: "border-border bg-background text-foreground",
  destructive: "border-red-500/50 text-red-600 dark:border-red-500 [&>svg]:text-red-600",
  success: "border-green-500/50 text-green-600 dark:border-green-500 [&>svg]:text-green-600",
  warning: "border-yellow-500/50 text-yellow-600 dark:border-yellow-500 [&>svg]:text-yellow-600"
};

export const Alert = ({ className = "", variant = "default", children, ...props }) => {
  return (
    <div
      role="alert"
      className={`relative w-full rounded-lg border px-4 py-3 text-sm ${alertVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export const AlertDescription = ({ className = "", children, ...props }) => {
  return (
    <div className={`text-sm [&_p]:leading-relaxed ${className}`} {...props}>
      {children}
    </div>
  );
};

export const AlertTitle = ({ className = "", children, ...props }) => {
  return (
    <h5 className={`mb-1 font-medium leading-none tracking-tight ${className}`} {...props}>
      {children}
    </h5>
  );
};