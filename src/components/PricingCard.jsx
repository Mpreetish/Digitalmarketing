import React from 'react';
import { Check } from 'lucide-react';

export default function PricingCard({ title, price, period, desc, features, popular = false, tier = "Standard" }) {
  return (
    <div className={`p-6 rounded-3xl border flex flex-col justify-between transition-all duration-300 ${popular ? 'bg-gradient-to-b from-sky-500 to-indigo-600 text-white shadow-xl scale-105 border-transparent z-10' : 'bg-white dark:bg-slate-800 border-gray-200/80 dark:border-slate-700/60'}`}>
      <div>
        {popular && <span className="bg-white text-indigo-600 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider float-right mb-4 shadow">Most Popular</span>}
        <h3 className="text-lg font-black tracking-tight mb-1">{title}</h3>
        <p className={`text-xs ${popular ? 'text-sky-100' : 'opacity-60'} mb-6`}>{desc}</p>
        
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-3xl font-black tracking-tight">{price}</span>
          <span className={`text-xs ${popular ? 'text-sky-200' : 'opacity-50'}`}>/{period}</span>
        </div>

        <ul className="space-y-3 text-xs font-medium">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <Check className={`w-3.5 h-3.5 shrink-0 ${popular ? 'text-white' : 'text-sky-500'}`} />
              <span className={popular ? 'text-sky-50' : 'opacity-80'}>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <a href="#contact" className={`w-full text-center py-3 rounded-xl text-xs font-bold mt-8 transition-all ${popular ? 'bg-white text-indigo-600 hover:bg-sky-50' : 'bg-gray-100 dark:bg-slate-700 hover:opacity-90'}`}>
        {tier === 'Enterprise' ? 'Initiate Consultation' : 'Deploy This Plan'}
      </a>
    </div>
  );
}