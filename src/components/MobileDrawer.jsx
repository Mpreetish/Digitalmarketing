import React from 'react';
import { X } from 'lucide-react';

export default function MobileDrawer({ isOpen, onClose }) {
  return (
    <>
      <div className={`fixed inset-0 z-[9998] bg-slate-900/45 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-all' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
      <nav className={`fixed top-0 right-0 h-screen w-[min(320px,90vw)] z-[9999] flex flex-col p-8 gap-6 border-l border-gray-100 dark:border-slate-800 bg-white dark:bg-slate-800 shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <span className="text-xl font-black grad-text">Aprisity</span>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700" aria-label="Close modal navigation panel">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex flex-col gap-1 mt-2">
          {['features', 'services', 'roi', 'pricing', 'faq', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} onClick={onClose} className="py-3 px-4 rounded-xl text-base font-semibold hover:bg-gray-100 dark:hover:bg-slate-700 capitalize transition-colors">
              {item === 'roi' ? 'ROI Calculator' : item}
            </a>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-3">
          <a href="#contact" onClick={onClose} className="w-full text-center py-3 rounded-xl font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-500">Get Started Free</a>
          <a href="#contact" onClick={onClose} className="w-full text-center py-3 rounded-xl font-semibold border border-gray-300 dark:border-slate-600">Schedule a Demo</a>
        </div>
      </nav>
    </>
  );
}