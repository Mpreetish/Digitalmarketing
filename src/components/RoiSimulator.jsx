import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

export default function RoiSimulator() {
  const [adSpend, setAdSpend] = useState(250000);
  const [roas, setRoas] = useState(4.5);
  const [revenue, setRevenue] = useState(0);
  const [profit, setProfit] = useState(0);

  useEffect(() => {
    const computedRevenue = adSpend * roas;
    const computedProfit = computedRevenue - adSpend;
    setRevenue(computedRevenue);
    setProfit(computedProfit);
  }, [adSpend, roas]);

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto" id="roi">
      <div className="border border-gray-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-800 p-8 md:p-12 rounded-3xl shadow-xl grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <div>
            <span className="section-eyebrow mb-3">ROI Calculator</span>
            <h2 className="text-3xl md:text-4xl font-black">Project Your Compounding <span className="grad-text">Growth</span></h2>
          </div>
          <p className="opacity-70 text-sm leading-relaxed">Adjust your targeted marketing variables to evaluate the optimization parameters your custom layout deployment will generate.</p>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>Monthly Investment Budget</span>
                <span className="text-sky-500">₹{(adSpend / 100000).toFixed(1)} Lakhs</span>
              </div>
              <input type="range" min="50000" max="5000000" step="50000" value={adSpend} onChange={(e) => setAdSpend(Number(e.target.value))} className="w-full accent-sky-500" />
            </div>

            <div>
              <div className="flex justify-between text-sm font-bold mb-2">
                <span>Target Platform ROAS Ratio</span>
                <span className="text-indigo-500">{roas.toFixed(1)}× Return</span>
              </div>
              <input type="range" min="1" max="15" step="0.5" value={roas} onChange={(e) => setRoas(Number(e.target.value))} className="w-full accent-indigo-500" />
            </div>
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-slate-900/60 p-8 rounded-2xl border dark:border-slate-700/50 space-y-4 text-center relative">
          <div>
            <p className="text-xs font-bold opacity-50 uppercase tracking-wider">Estimated Revenue Stream</p>
            <p className="text-4xl font-black text-emerald-500 mt-1">₹{revenue.toLocaleString('en-IN')}</p>
          </div>
          <div className="border-t dark:border-slate-700/60 my-4"></div>
          <div>
            <p className="text-xs font-bold opacity-50 uppercase tracking-wider">Net Pipeline Yield Growth</p>
            <p className="text-2xl font-black grad-text mt-1">+ ₹{profit.toLocaleString('en-IN')}</p>
          </div>
          <p className="text-[10px] opacity-40 leading-tight pt-2">Calculations are modeled around predictive multi-channel indexing variables. Absolute numbers will scale depending on baseline industry benchmarks.</p>
        </div>
      </div>
    </section>
  );
}