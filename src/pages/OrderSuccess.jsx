import React, { useState } from 'react';
import { CheckCircle2, Navigation, ArrowRight, ShieldCheck, Clock, MapPin, Sparkles } from 'lucide-react';

export const OrderSuccess = ({ orderDetails, onBackToDiscover }) => {
  const [toastMessage, setToastMessage] = useState(null);

  const orderId = orderDetails?.orderId || "FD-2049";
  const restaurantName = orderDetails?.restaurantName || "Madras Tiffin House";
  const location = orderDetails?.location || "Anna Nagar, Chennai";
  const eta = "20 MIN";

  const handleTrackDelivery = () => {
    setToastMessage("🛵 Delivery partner assigned! On the way to your kitchen...");
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="min-h-screen py-16 flex items-center justify-center relative px-4 bg-[#1A120D]">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-[#231812] border border-[#FF991C] text-[#FF991C] font-cyber text-xs font-bold shadow-glow-orange flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 fill-[#FF991C]" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-xl w-full rounded-3xl bg-[#231812] border border-[#FF991C]/40 p-6 sm:p-10 text-center space-y-8 shadow-glow-orange relative overflow-hidden">
        
        {/* Top Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF991C]/15 border border-[#FF991C]/40 text-[#FF991C] font-cyber text-[11px] font-bold uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-ping"></span>
          ORDER CONFIRMED
        </div>

        {/* Animated Check Pulse Icon */}
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#FF991C]/20 animate-ping opacity-75"></div>
          <div className="relative w-20 h-20 rounded-full bg-[#1A120D] border-2 border-[#FF991C] flex items-center justify-center text-[#FF991C] shadow-glow-orange">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>
        </div>

        {/* Headline */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-black font-cyber text-white tracking-wider">
            YOUR CRAVING IS ON ITS WAY!
          </h1>
          <p className="text-sm text-[#FEDCBA]/80">
            Your food is being prepared fresh at {restaurantName} in {location}.
          </p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#1A120D] border border-[#38261C] text-left">
          <div>
            <div className="text-[10px] font-cyber text-[#FFB357] uppercase">ORDER ID</div>
            <div className="text-sm font-cyber font-bold text-[#FF991C] mt-0.5">{orderId}</div>
          </div>
          <div>
            <div className="text-[10px] font-cyber text-[#FFB357] uppercase">ESTIMATED ETA</div>
            <div className="text-sm font-cyber font-bold text-white mt-0.5 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#FF991C]" /> {eta}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-cyber text-[#FFB357] uppercase">RESTAURANT</div>
            <div className="text-sm font-cyber font-bold text-slate-200 mt-0.5 truncate">{restaurantName}</div>
          </div>
        </div>

        {/* Delivery Progress Line */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-cyber font-bold text-[#FF991C] tracking-wider uppercase text-left">
            LIVE DELIVERY STATUS
          </div>
          
          <div className="relative flex items-center justify-between px-2">
            {/* Background Line */}
            <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-[#38261C] z-0"></div>
            {/* Active Line Segment */}
            <div className="absolute left-6 w-1/2 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-[#FF991C] to-[#22C55E] shadow-glow-orange z-0 animate-pulse"></div>

            {/* Step 1: Confirmed */}
            <div className="relative z-10 flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 rounded-full bg-[#FF991C] text-black font-cyber font-extrabold text-xs flex items-center justify-center shadow-glow-orange-sm">
                ✓
              </div>
              <span className="text-[10px] font-cyber font-bold text-[#FF991C]">CONFIRMED</span>
            </div>

            {/* Step 2: Preparing */}
            <div className="relative z-10 flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 rounded-full bg-[#1A120D] border-2 border-[#FF991C] text-[#FF991C] font-cyber font-extrabold text-xs flex items-center justify-center animate-pulse">
                ●
              </div>
              <span className="text-[10px] font-cyber font-bold text-white">PREPARING</span>
            </div>

            {/* Step 3: Delivery */}
            <div className="relative z-10 flex flex-col items-center gap-1.5">
              <div className="w-7 h-7 rounded-full bg-[#1A120D] border border-[#38261C] text-[#6F574A] font-cyber text-xs flex items-center justify-center">
                ○
              </div>
              <span className="text-[10px] font-cyber text-[#6F574A]">DISPATCHED</span>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleTrackDelivery}
            className="w-full py-3.5 rounded-xl bg-[#FF991C] hover:bg-[#FFB357] text-black font-cyber font-bold text-xs tracking-wider flex items-center justify-center gap-2 shadow-glow-orange transition-all"
          >
            <Navigation className="w-4 h-4" />
            <span>TRACK DELIVERY →</span>
          </button>

          <button
            onClick={onBackToDiscover}
            className="w-full py-3.5 rounded-xl bg-[#1A120D] hover:bg-[#231812] text-white border border-[#38261C] hover:border-[#FF991C]/50 font-cyber font-bold text-xs tracking-wider transition-all"
          >
            BACK TO DISCOVER
          </button>
        </div>

      </div>
    </div>
  );
};
