import React, { useState, useEffect } from 'react';
import FixedHeader from './components/FixedHeader';
import MobileDrawer from './components/MobileDrawer';
import HeroSection from './components/HeroSection';
import BrandMarquee from './components/BrandMarquee';
import BentoCard from './components/BentoCard';
import ServicesCarousel from './components/ServicesCarousel';
import RoiSimulator from './components/RoiSimulator';
import PricingCard from './components/PricingCard';
import AccordionItem from './components/AccordionItem';
import { Cpu, Brain, PieChart, Target, RefreshCw, BellRing, CheckCircle2, Send, MessageSquare, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [billingCycle, setBillingCycle] = useState('monthly');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setIsFormSubmitted(true);
  };

  return (
    <div className="min-h-screen transition-colors duration-300">
      <FixedHeader isDarkMode={isDarkMode} onToggleTheme={toggleTheme} onOpenDrawer={() => setIsDrawerOpen(true)} />
      <MobileDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      
      <main>
        <HeroSection />
        <BrandMarquee />

        {/* Global Performance Statistics Grid */}
        <section className="py-20 px-6 max-w-7xl mx-auto" id="stats">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-6 text-center border border-gray-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800 rounded-3xl shadow-sm hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl font-black grad-text mb-1">₹500Cr+</p>
              <p className="text-sm font-medium opacity-60">Ad Spend Managed</p>
              <p className="text-xs mt-2 opacity-40">FY 2025–26</p>
            </div>
            <div className="p-6 text-center border border-gray-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800 rounded-3xl shadow-sm hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl font-black grad-text mb-1">7.5×</p>
              <p className="text-sm font-medium opacity-60">Average ROAS</p>
              <p className="text-xs mt-2 opacity-40">Across all campaigns</p>
            </div>
            <div className="p-6 text-center border border-gray-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800 rounded-3xl shadow-sm hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl font-black grad-text mb-1">3,000+</p>
              <p className="text-sm font-medium opacity-60">Brand Partners</p>
              <p className="text-xs mt-2 opacity-40">Pan-India presence</p>
            </div>
            <div className="p-6 text-center border border-gray-200/80 dark:border-slate-700/70 bg-white dark:bg-slate-800 rounded-3xl shadow-sm hover:-translate-y-1 transition-all duration-300">
              <p className="text-4xl font-black grad-text mb-1">48hrs</p>
              <p className="text-sm font-medium opacity-60">Avg. Onboarding</p>
              <p className="text-xs mt-2 opacity-40">From signup to live</p>
            </div>
          </div>
        </section>

        {/* Feature Section Architecture (Bento Grid Layout) */}
        <section className="py-20 px-6 max-w-7xl mx-auto" id="features">
          <div className="text-center mb-14">
            <span className="section-eyebrow mb-4"><Cpu className="w-3 h-3 inline mr-1" /> Platform Features</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Everything You Need to <span className="grad-text">Dominate</span></h2>
            <p className="max-w-xl mx-auto opacity-60 text-lg">One unified platform to plan, launch, optimize and scale every campaign across Meta, Google, YouTube & more.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Row 1: 2+1 */}
            <BentoCard className="md:col-span-2 flex flex-col md:flex-row gap-6 items-start">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-[#E0F2FE]">
                <Brain className="w-7 h-7 text-[#0369A1]" />
              </div>
              <div>
                <span className="inline-block text-xs font-bold px-2 py-1 rounded-full mb-3 bg-[#E0F2FE] text-[#0369A1]">AI-Powered</span>
                <h3 className="text-xl font-black mb-2">Autonomous AI Bid Manager</h3>
                <p className="opacity-60 text-sm leading-relaxed">Our proprietary ML engine analyses 200+ signals every 15 minutes — adjusting bids, pausing underperformers, and reallocating budget in real-time so you never overspend. Average CPA reduction: <strong>42%</strong>.</p>
                <div className="flex gap-3 mt-4 flex-wrap">
                  <span className="text-xs px-3 py-1 rounded-full font-semibold bg-[#E2ECE9] text-[#2D4A43]">Meta Ads</span>
                  <span className="text-xs px-3 py-1 rounded-full font-semibold bg-[#E0F2FE] text-[#0369A1]">Google Ads</span>
                  <span className="text-xs px-3 py-1 rounded-full font-semibold bg-[#F3E8FF] text-[#6B21A8]">YouTube</span>
                </div>
              </div>
            </BentoCard>

            <BentoCard>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-[#F3E8FF]">
                <PieChart className="w-7 h-7 text-[#6B21A8]" />
              </div>
              <h3 className="text-xl font-black mb-2">Unified Analytics Hub</h3>
              <p className="opacity-60 text-sm leading-relaxed">Cross-channel attribution in one dashboard. No more spreadsheet hell — track ROAS, CAC, LTV & ACOS with a single source of truth.</p>
            </BentoCard>

            {/* Row 2: 1+2 */}
            <BentoCard>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-[#FCECEF]">
                <Target className="w-7 h-7 text-[#6B3A42]" />
              </div>
              <h3 className="text-xl font-black mb-2">Hyper-Local Targeting</h3>
              <p className="opacity-60 text-sm leading-relaxed">Pin-code level geo-targeting across Tier 1, 2 & 3 cities. Reach the right buyer — in their language, at the right time.</p>
            </BentoCard>

            <BentoCard className="md:col-span-2">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-[#E2ECE9]">
                  <RefreshCw className="w-7 h-7 text-[#2D4A43]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black mb-2">Creative A/B Engine</h3>
                  <p className="opacity-60 text-sm leading-relaxed">Auto-rotate creatives. AI picks winners in 48 hours. Stop wasting budget on losing ads before humans even notice.</p>
                </div>
              </div>
            </BentoCard>

            {/* Row 3: Full-width */}
            <BentoCard className="md:col-span-3">
              <div className="flex flex-col md:flex-row gap-6 items-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 bg-[#E0F2FE]">
                  <img src="https://api.iconify.design/logos:whatsapp-icon.svg" className="w-7 h-7" alt="WhatsApp" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black mb-2">Smart Alerts & Anomaly Detection</h3>
                  <p className="opacity-60 text-sm leading-relaxed">Never miss a performance spike or budget bleed. WhatsApp + Email alerts fire instantly when your campaigns deviate from target KPIs — keeping you in control 24/7.</p>
                </div>
                <div className="md:w-96 mt-4 md:mt-0 p-3 rounded-xl text-sm font-medium flex items-center gap-3 bg-[#E2ECE9] text-[#2D4A43] shrink-0">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#2D4A43]" />
                  <span>Budget overspend alert: Campaign "Diwali Sale" exceeded daily cap by 18%. Auto-paused. ✓</span>
                </div>
              </div>
            </BentoCard>
          </div>
        </section>

        <ServicesCarousel />
        <RoiSimulator />

        {/* Pricing System Matrix */}
        <section className="py-20 px-6 max-w-7xl mx-auto" id="pricing">
          <div className="text-center mb-14">
            <span className="section-eyebrow mb-4"><Sparkles className="w-3 h-3 inline mr-1" /> Flexible Pricing</span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Transparent Pricing. <span className="grad-text">No Surprises.</span></h2>
            <p className="max-w-xl mx-auto opacity-60 text-lg mb-8">Choose the tier that fits your growth ambitions. Save 20% on Annual commitments.</p>
            
            <div className="inline-flex items-center gap-2 px-1.5 py-1.5 bg-gray-100 dark:bg-slate-800 rounded-full border dark:border-slate-700 shadow-sm">
              <button onClick={() => setBillingCycle('monthly')} className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${billingCycle === 'monthly' ? 'bg-sky-500 text-white shadow' : 'opacity-60'}`}>Monthly</button>
              <button onClick={() => setBillingCycle('yearly')} className={`px-5 py-2 rounded-full text-xs font-bold transition-all relative ${billingCycle === 'yearly' ? 'bg-sky-500 text-white shadow' : 'opacity-60'}`}>
                Yearly
                <span className="absolute -top-3 -right-3 bg-emerald-500 text-white px-2 py-0.5 rounded-md font-black tracking-tight scale-75 text-[9px]">SAVE 20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            <PricingCard title="Growth Core" price={billingCycle === 'monthly' ? "₹24,999" : "₹19,999"} period="mo" desc="Perfect for emerging D2C brands starting their digital journey." features={["Up to ₹3L Monthly Ad Spend","2 Core Active Integration Channels","Standard AI Automation Engine","Email Ticket Helpdesk Matrix"]} />
            <PricingCard title="Scale Pro" price={billingCycle === 'monthly' ? "₹49,999" : "₹39,999"} period="mo" desc="For fast-scaling local businesses needing higher capacity layout systems." features={["Up to ₹10L Monthly Ad Spend","All Platform Integration Channels","Advanced ML Bidding Algorithms","Priority 6-Hour Resolution Support"]} popular={true} />
            <PricingCard title="Max Velocity" price={billingCycle === 'monthly' ? "₹89,999" : "₹71,999"} period="mo" desc="Designed for structured hyper-growth industry pipelines." features={["Up to ₹30L Monthly Ad Spend","Multi-Account Cross Attribution","Creative Copywriting GenAI Engine","Dedicated Strategy Account Manager"]} />
            <PricingCard title="Enterprise Nexus" price="Custom" period="Quote" desc="Tailored deployments matching high-volume institutional investments." features={["Unlimited Ad Budget Management","Custom Predictive Data Integrations","NOC Dedicated Slack Channels","On-Premises Account Audits"]} tier="Enterprise" />
          </div>
        </section>

        {/* Structured Customer FAQ Canvas */}
        <section className="py-20 px-6 max-w-4xl mx-auto" id="faq">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black mb-4">Frequently Asked <span className="grad-text">Questions</span></h2>
            <p className="opacity-60">Got queries? We have detailed technical operational insights ready for you.</p>
          </div>
          <div className="space-y-3">
            <AccordionItem title="How does the 10x ROI platform tracking model calculate conversions?" summary="Aprisity hooks up natively directly via standard webhook API endpoints or tracking SDK tags directly to clean conversion pages. It counts deduplicated sales items utilizing modern first-party cookie infrastructure tracking matrices." />
            <AccordionItem title="Is my company's advertising budget safe with completely autonomous AI triggers?" summary="Absolutely. You set binding min/max parameters, target guardrails, and explicit daily budget safety ceilings. The AI works strictly within your exact operational business constraints." />
            <AccordionItem title="Can we switch between standard subscription plans or cancel pipelines at any time?" summary="Yes, all normal configurations are contract-flexible. If you decide to close a cycle, data remains accessible for standard compliance exports." />
          </div>
        </section>

        {/* Lead Capture Module Interface */}
        <section className="py-20 px-6 max-w-5xl mx-auto relative" id="contact">
          <div className="border border-gray-200/80 dark:border-slate-700/60 bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-12 shadow-xl grid md:grid-cols-5 gap-8 overflow-hidden relative">
            
            {isFormSubmitted && (
              <div className="absolute inset-0 bg-white/95 dark:bg-slate-900/95 flex flex-col items-center justify-center p-6 z-30 text-center animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-black mb-2">Message Dispatched Successfully!</h3>
                <p className="opacity-70 max-w-md text-sm">One of our Chennai-based technical brand engineers will map your business audit and connect over phone/WhatsApp within 4 business hours.</p>
              </div>
            )}

            <div className="md:col-span-2 space-y-6">
              <h2 className="text-3xl font-black tracking-tight">Ready to Accelerate Your <span className="grad-text">Pipeline?</span></h2>
              <p className="opacity-70 text-sm leading-relaxed">Book a live architecture call now or write down your deployment constraints to access your zero-fee trial window.</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-sky-500" /> <span>growth@nexusflow.in</span></div>
                <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-sky-500" /> <span>+91 44 4893 9201</span></div>
                <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-sky-500" /> <span>OMR Tech Corridor, Chennai, TN</span></div>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="md:col-span-3 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" required className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 outline-none focus:border-sky-500 transition-all text-sm" />
                <input type="email" placeholder="Business Email" required className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 outline-none focus:border-sky-500 transition-all text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone Number (WhatsApp)" required className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 outline-none focus:border-sky-500 transition-all text-sm" />
                <input type="text" placeholder="Brand / Website URL" required className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 outline-none focus:border-sky-500 transition-all text-sm" />
              </div>
              <textarea placeholder="Tell us about your current operational ad-spend bottle-necks..." rows="4" className="w-full p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 outline-none focus:border-sky-500 transition-all text-sm resize-none"></textarea>
              <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-indigo-500 text-white rounded-xl font-bold hover:opacity-95 shadow-md flex items-center justify-center gap-2 text-sm"><Send className="w-4 h-4" /> Initialize My Growth Strategy Audit</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-gray-200/60 dark:border-slate-800 text-center text-xs opacity-50">
        <p>© 2026 Aprisity Technologies Private Limited. Made for the high-growth Indian business ecosystem. All Rights Reserved.</p>
      </footer>
    </div>
  );
}