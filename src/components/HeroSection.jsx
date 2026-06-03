import React from 'react';
import { Sparkles, Calculator } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden" id="hero">
      <div className="absolute w-96 h-96 -top-20 -left-20 rounded-full filter blur-[80px] pointer-events-none opacity-30 bg-gradient-to-r from-sky-500 to-transparent"></div>
      <div className="absolute w-80 h-80 top-10 right-10 rounded-full filter blur-[80px] pointer-events-none opacity-20 bg-gradient-to-r from-purple-500 to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex justify-center mb-6">
          <span className="section-eyebrow">
            <Sparkles className="w-3 h-3 inline mr-1" /> #1 Performance Marketing Platform in India
          </span>
        </div>

        <h1 className="text-center text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6">
          Scale Revenue<br />
          <span className="grad-text">10× Faster.</span><br />
          <span className="opacity-50">Without the Guesswork.</span>
        </h1>

        <p className="text-center text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed opacity-80">
          AI-powered ad management, real-time analytics & guaranteed ROI — trusted by <strong>3,000+ Indian brands</strong> to turn ad-spend into compounding revenue.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a href="#contact" className="px-8 py-4 rounded-2xl font-bold text-white text-base bg-gradient-to-r from-sky-500 to-indigo-500 hover:scale-105 hover:shadow-lg transition-all">
            Start Free Trial — No Credit Card
          </a>
          <a href="#roi" className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base border-2 border-gray-300 dark:border-slate-700 hover:scale-105 transition-all">
            <Calculator className="w-5 h-5" /> Calculate My ROI
          </a>
        </div>

        {/* Hero Interactive UI Analytics Simulation */}
        <div className="border border-gray-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-800 rounded-3xl max-w-5xl mx-auto p-4 md:p-6 shadow-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <div className="rounded-2xl p-4 bg-gradient-to-br from-sky-500 to-sky-700 text-white shadow-sm">
              <p className="text-blue-100 text-xs font-semibold mb-1">Total Ad Spend</p>
              <p className="text-2xl font-black">₹48.2L</p>
              <p className="text-blue-200 text-xs mt-1">↑ 24% vs last month</p>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-sm">
              <p className="text-emerald-100 text-xs font-semibold mb-1">Revenue Generated</p>
              <p className="text-2xl font-black">₹3.6Cr</p>
              <p className="text-emerald-200 text-xs mt-1">↑ 7.5× ROAS</p>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-purple-500 to-purple-700 text-white shadow-sm">
              <p className="text-purple-100 text-xs font-semibold mb-1">Active Campaigns</p>
              <p className="text-2xl font-black">142</p>
              <p className="text-purple-200 text-xs mt-1">↑ 18 new this week</p>
            </div>
            <div className="rounded-2xl p-4 bg-gradient-to-br from-amber-500 to-amber-700 text-white shadow-sm">
              <p className="text-amber-100 text-xs font-semibold mb-1">Avg. CTR</p>
              <p className="text-2xl font-black">4.82%</p>
              <p className="text-amber-200 text-xs mt-1">Industry avg: 1.9%</p>
            </div>
          </div>
          <div className="rounded-2xl p-4 bg-gray-50 dark:bg-slate-900/50 border dark:border-slate-700/50 relative overflow-hidden">
            <p className="text-xs font-semibold mb-3 opacity-60">Revenue Pipeline — Last 30 Days</p>
            <div className="flex items-end gap-1.5 h-24">
              {[40, 55, 48, 70, 62, 80, 73, 90, 85, 100, 95, 88].map((val, idx) => (
                <div key={idx} style={{ height: `${val}%` }} className="flex-1 rounded-t-md bg-gradient-to-t from-sky-500 to-indigo-500 transition-all duration-500 hover:brightness-110"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}