import React from 'react';
import { Zap, Moon, Sun, Menu } from 'lucide-react';

export default function FixedHeader({ isDarkMode, onToggleTheme, onOpenDrawer }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-gray-200/80 dark:border-slate-800/60">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-black text-xl">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white bg-gradient-to-r from-sky-500 to-indigo-500">
            <Zap className="w-4 h-4" />
          </div>
          <span class="grad-text">Aprisity</span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {['features', 'services', 'roi', 'pricing', 'faq'].map((link) => (
            <a key={link} href={`#${link}`} className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-slate-800 capitalize transition-colors">
              {link === 'roi' ? 'ROI Calculator' : link}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button onClick={onToggleTheme} className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle structural layout theme">
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>
          <a href="#contact" className="px-4 py-2 rounded-xl text-sm font-semibold border border-gray-300 dark:border-slate-600 hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">Schedule Demo</a>
          <a href="#contact" className="px-4 py-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-500 hover:opacity-90 transition-all">Get Started Free →</a>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button onClick={onToggleTheme} className="w-9 h-9 rounded-xl flex items-center justify-center" aria-label="Toggle layout color setting">
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={onOpenDrawer} className="w-9 h-9 rounded-xl flex items-center justify-center" aria-label="Open modular links menu">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}