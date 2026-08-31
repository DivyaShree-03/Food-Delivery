import React, { useState, useEffect } from 'react';
import { DEALS } from '../data/restaurants';
import { Tag, Clock, Check, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const DealSection = () => {
  const { applyCoupon, coupon } = useCart();
  const [copiedCode, setCopiedCode] = useState(null);

  // Real-time Countdown Timer (01:42:18 countdown simulation)
  const [timeLeft, setTimeLeft] = useState({
    hours: 1,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 2, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (num) => String(num).padStart(2, '0');

  const handleClaim = (code) => {
    applyCoupon(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <section id="live-deals-section" className="w-full bg-[#E8C6A3] p-6 sm:p-8 rounded-3xl border border-[#D9B08C]/40 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4 border-b border-[#D9B08C]/40 pb-4">
        <div>
          <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-widest block mb-1 font-bold">
            03 // LIVE DEALS
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B13] tracking-tight flex items-center gap-2">
            LIVE DEALS & OFFERS <Sparkles className="w-5 h-5 text-[#D97706] animate-pulse" />
          </h2>
        </div>

        {/* Countdown Component */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#FFF4E6] border border-[#FF991C]/50 shadow-glow-orange-sm">
          <Clock className="w-4 h-4 text-[#D97706] animate-spin" style={{ animationDuration: '6s' }} />
          <div className="flex flex-col">
            <span className="text-[9px] font-cyber text-[#6F574A] tracking-widest uppercase font-bold">
              EXPIRES IN
            </span>
            <span className="text-sm font-cyber font-black text-[#D97706] tracking-widest">
              {formatTime(timeLeft.hours)} : {formatTime(timeLeft.minutes)} : {formatTime(timeLeft.seconds)}
            </span>
          </div>
        </div>
      </div>

      {/* 3 Deal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {DEALS.map((deal) => {
          const isApplied = coupon === deal.code;
          const isJustCopied = copiedCode === deal.code;

          return (
            <div
              key={deal.id}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${deal.bgGradient} border ${deal.borderColor} p-5 flex flex-col justify-between transition-all duration-300 hover:scale-[1.02] shadow-xl group text-white`}
            >
              {/* Corner Tag */}
              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-cyber font-bold px-2.5 py-1 rounded-lg border ${deal.badgeColor}`}>
                  {deal.tag}
                </span>
                <Tag className="w-4 h-4 text-[#FEDCBA]/60 group-hover:text-[#FF991C] transition-colors" />
              </div>

              {/* Deal Offer Headline */}
              <div className="space-y-1 mb-6">
                <div className="text-2xl font-cyber font-black text-white tracking-wider">
                  {deal.title}
                </div>
                <div className="text-xs font-cyber text-[#FF991C] font-bold uppercase tracking-wide">
                  {deal.subtitle}
                </div>
                <p className="text-xs text-[#FEDCBA]/90 pt-1 leading-relaxed">
                  {deal.desc}
                </p>
              </div>

              {/* Coupon Code & Claim CTA */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="px-3 py-1.5 rounded-xl bg-black/60 border border-dashed border-[#FF991C]/40 font-mono text-xs font-bold text-[#FF991C] tracking-wider">
                  {deal.code}
                </div>

                <button
                  onClick={() => handleClaim(deal.code)}
                  className={`px-3.5 py-1.5 rounded-xl font-cyber font-bold text-xs transition-all flex items-center gap-1.5 shadow-md ${
                    isApplied || isJustCopied
                      ? 'bg-[#22C55E] text-black border border-[#22C55E]'
                      : 'bg-[#FF991C] hover:bg-[#FFB357] text-black border border-[#FF991C]'
                  }`}
                >
                  {isApplied || isJustCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>APPLIED</span>
                    </>
                  ) : (
                    <span>CLAIM CODE</span>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </section>
  );
};
