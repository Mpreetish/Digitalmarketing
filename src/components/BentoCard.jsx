import React from 'react';

export default function BentoCard({ children, className = "" }) {
  return (
    <div className={`p-8 rounded-[1.5rem] border border-gray-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}