import React from 'react';

export default function BrandMarquee() {
  const corporateBrands = ["Flipkart", "Meesho", "Zomato", "boAt", "UpGrad", "Curefit", "Nykaa", "Razorpay", "PhonePe", "BharatPe"];
  return (
    <div className="py-10 overflow-hidden border-y border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/20">
      <div className="flex gap-12 w-max animate-marquee">
        {[...corporateBrands, ...corporateBrands].map((brand, idx) => (
          <span key={idx} className="font-black text-xl opacity-40 select-none shrink-0 tracking-tight">
            {brand}
          </span>
        ))}
      </div>
    </div>
  );
}