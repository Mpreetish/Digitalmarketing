import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function AccordionItem({ title, summary }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-800 rounded-2xl overflow-hidden transition-all shadow-sm">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-5 text-left font-bold text-sm md:text-base gap-4">
        <span>{title}</span>
        <ChevronDown className={`w-4 h-4 text-sky-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-40 border-t dark:border-slate-700/50' : 'max-h-0'}`}>
        <p className="p-5 text-xs md:text-sm opacity-70 leading-relaxed">{summary}</p>
      </div>
    </div>
  );
}