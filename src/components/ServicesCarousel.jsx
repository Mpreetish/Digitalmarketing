import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, TrendingUp, Sparkles, MessageSquare, Megaphone } from 'lucide-react';

export default function ServicesCarousel() {
  const containerRef = useRef(null);
  const coreServices = [
    { title: "Performance Marketing", icon: <TrendingUp className="w-6 h-6 text-white" />, text: "Meta, Google, Amazon & Flipkart Ads — fully managed. Data-driven bidding strategies that maximize ROAS from day one.", fee: "Starting ₹24,999/mo", bg: "from-blue-500/10 to-indigo-500/5", textCol: "text-blue-600 dark:text-blue-400" },
    { title: "AI Creative Engineering", icon: <Sparkles className="w-6 h-6 text-white" />, text: "High-converting ad creatives generated, iterated, and variant-tested at scale. Stop waiting weeks for design turnaround frameworks.", fee: "Starting ₹19,999/mo", bg: "from-purple-500/10 to-pink-500/5", textCol: "text-purple-600 dark:text-purple-400" },
    { title: "WhatsApp Automation Hub", icon: <MessageSquare className="w-6 h-6 text-white" />, text: "Automate abandonment alerts, order updates, customer reviews, and automated conversational support via WhatsApp Business API nodes.", fee: "Starting ₹14,999/mo", bg: "from-emerald-500/10 to-teal-500/5", textCol: "text-emerald-600 dark:text-emerald-400" },
    { title: "Influencer Marketing Core", icon: <Megaphone className="w-6 h-6 text-white" />, text: "Connect instantly with 5,000+ vetted Indian creators. Track conversions and brand lift, not just baseline surface impressions.", fee: "Custom Retainer Plans", bg: "from-amber-500/10 to-orange-500/5", textCol: "text-amber-600 dark:text-amber-400" }
  ];

  const handleSlideScroll = (direction) => {
    if (containerRef.current) {
      const offsetWidth = direction === 'left' ? -340 : 340;
      containerRef.current.scrollBy({ left: offsetWidth, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto" id="services">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <span className="section-eyebrow mb-3">Our Core Verticals</span>
          <h2 className="text-4xl font-black">Full-Stack <span className="grad-text">Growth Engine</span></h2>
        </div>
        <div className="flex gap-2">
          <button onClick={() => handleSlideScroll('left')} className="p-3 rounded-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"><ArrowLeft className="w-4 h-4" /></button>
          <button onClick={() => handleSlideScroll('right')} className="p-3 rounded-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:bg-gray-50 dark:hover:bg-slate-700 transition-all"><ArrowRight className="w-4 h-4" /></button>
        </div>
      </div>

      <div ref={containerRef} className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {coreServices.map((service, idx) => (
          <div key={idx} className="min-w-[300px] md:min-w-[360px] snap-start border border-gray-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-800 p-6 rounded-3xl flex flex-col justify-between shadow-sm">
            <div className={`p-6 rounded-2xl bg-gradient-to-br ${service.bg}`}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-sky-500 shadow-md">
                {service.icon}
              </div>
              <h3 className={`text-lg font-black mb-2 ${service.textCol}`}>{service.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed">{service.text}</p>
            </div>
            <p className="mt-6 text-xs font-bold opacity-40 tracking-tight">{service.fee} + 18% GST</p>
          </div>
        ))}
      </div>
    </section>
  );
}