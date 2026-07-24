import React from 'react';

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'h-4.5 w-4.5 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  return (
    <div className={`relative inline-block ${className}`}>
      <div className={`rounded-full border-slate-800/80 ${sizeClasses[size]}`}></div>
      <div
        className={`absolute inset-0 animate-spin rounded-full border-emerald-500 border-t-transparent ${sizeClasses[size]}`}
      ></div>
    </div>
  );
};

export default Spinner;
