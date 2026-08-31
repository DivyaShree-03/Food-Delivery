import React, { useState } from 'react';
import { Search, ArrowRight, MapPin, ChevronDown, Clock, Star, Flame, Sparkles } from 'lucide-react';
import { CHENNAI_LOCATIONS } from '../data/restaurants';

export const Hero = ({
  searchQuery,
  setSearchQuery,
  onExploreClick,
  searchInputRef,
  selectedLocation = "Anna Nagar, Chennai",
  setSelectedLocation,
  onQuickChipClick,
}) => {
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  const quickChips = ["Dosa", "Biryani", "Idli", "Meals", "Parotta", "Filter Coffee"];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onExploreClick();
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-20 border-b border-[#D97706]/20 bg-[#FEDCBA] bg-cyber-grid">
      {/* Subtle glowing warm ambient blobs */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-[#FF991C]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FFF4E6]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Branding, Search & Quick Chips */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Location Marker Badge */}
            <div className="relative">
              <button
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF8F0] border border-[#FF991C]/40 text-xs text-[#2A1B13] shadow-glow-orange-sm hover:border-[#FF991C] transition-all font-semibold"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
                <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-wider">
                  DELIVERING TO
                </span>
                <span className="font-bold text-[#2A1B13] flex items-center gap-1">
                  {selectedLocation} <ChevronDown className="w-3.5 h-3.5 text-[#D97706]" />
                </span>
              </button>

              {/* Dropdown Menu */}
              {isLocationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#2A1B13] text-[#FFF4E6] border border-[#FF991C]/50 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl">
                  <div className="px-3.5 py-1.5 text-[10px] font-cyber text-[#FF991C] border-b border-[#38261C] mb-1 uppercase tracking-wider">
                    SELECT CHENNAI LOCATION
                  </div>
                  <div className="max-h-56 overflow-y-auto">
                    {CHENNAI_LOCATIONS.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          if (setSelectedLocation) setSelectedLocation(loc);
                          setIsLocationDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between hover:bg-[#1A120D] transition-colors ${
                          selectedLocation === loc ? 'text-[#FF991C] bg-[#FF991C]/10 font-bold' : 'text-[#FEDCBA]'
                        }`}
                      >
                        <span>{loc}</span>
                        {selectedLocation === loc && <span className="w-1.5 h-1.5 rounded-full bg-[#FF991C]"></span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#2A1B13] leading-[1.1]">
              YOUR CRAVINGS, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D97706] via-[#FF991C] to-[#D97706] font-cyber">
                OUR DELIVERY.
              </span>
            </h1>

            {/* Supporting Subtext */}
            <p className="text-[#6F574A] text-base sm:text-lg max-w-xl leading-relaxed font-medium">
              Chennai's favourites delivered fresh, fast and right when you're craving them. Hot tiffins, authentic biryanis, and filter coffee delivered to your doorstep.
            </p>

            {/* SEARCH INPUT BAR - Clear Separation (Input 75%, Button 25%) */}
            <div className="w-full max-w-xl pt-1">
              <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center gap-3">
                
                {/* Wide Search Input (75%) */}
                <div className="relative w-full sm:flex-1">
                  <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#D97706] pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Find your craving..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-[#FFF8F0] border border-[#FF991C]/40 text-[#2A1B13] placeholder-[#6F574A]/60 focus:outline-none focus:border-[#FF991C] focus:ring-2 focus:ring-[#FF991C]/30 shadow-md transition-all text-sm sm:text-base font-semibold"
                  />
                </div>

                {/* Separate Fixed-Width CTA Button (25%) */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#FF991C] hover:bg-[#FFB357] text-black font-cyber font-black text-xs sm:text-sm tracking-wider flex items-center justify-center gap-2 shadow-glow-orange transition-all hover:scale-[1.02] flex-shrink-0"
                >
                  <span>FIND FOOD</span>
                  <ArrowRight className="w-4 h-4 stroke-[3]" />
                </button>

              </form>

              {/* Active Filter Clear Bar */}
              {searchQuery && (
                <div className="mt-2.5 text-xs text-[#D97706] font-cyber flex items-center gap-2">
                  <span>SEARCHING FOR:</span>
                  <span className="underline font-bold text-[#2A1B13]">"{searchQuery}"</span>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="ml-2 text-[#6F574A] hover:text-[#2A1B13] underline text-[10px]"
                  >
                    CLEAR
                  </button>
                </div>
              )}
            </div>

            {/* Quick Craving Search Chips */}
            <div className="pt-2 w-full max-w-xl">
              <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-wider block mb-2 font-bold">
                QUICK CRAVINGS:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {quickChips.map((chip) => (
                  <button
                    key={chip}
                    onClick={() => {
                      if (onQuickChipClick) {
                        onQuickChipClick(chip);
                      } else {
                        setSearchQuery(chip);
                        onExploreClick();
                      }
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-[#FFF8F0] border border-[#FF991C]/30 hover:border-[#FF991C] text-xs font-bold text-[#2A1B13] hover:text-[#D97706] transition-all hover:scale-105 shadow-xs"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Strong Food-First Composition */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Visual Container */}
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/3] rounded-3xl overflow-hidden border border-[#FF991C]/50 bg-[#FFF8F0] shadow-glow-orange p-2.5 group">
              
              {/* Dominant Hero Food Photography (Masala Dosa Feast) */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1000&q=80"
                  alt="Authentic South Indian Masala Dosa Feast"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-95 contrast-105"
                />
                
                {/* Warm Vignette Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A1B13]/80 via-transparent to-transparent"></div>

                {/* Top Left Floating Food HUD Badge */}
                <div className="absolute top-4 left-4 backdrop-blur-md bg-[#2A1B13]/90 text-white border border-[#FF991C]/50 rounded-xl px-3.5 py-2 flex items-center gap-2.5 shadow-2xl">
                  <div className="w-8 h-8 rounded-lg bg-[#FF991C] text-black flex items-center justify-center text-lg font-bold">
                    🥞
                  </div>
                  <div>
                    <div className="text-[9px] font-cyber text-[#FF991C] uppercase tracking-wider">FEATURED DISH</div>
                    <div className="text-xs font-bold text-white font-cyber">MASALA DOSA FEAST</div>
                  </div>
                </div>

                {/* Top Right Rating Badge */}
                <div className="absolute top-4 right-4 backdrop-blur-md bg-[#D97706] text-white rounded-xl px-3 py-1 text-xs font-cyber font-bold flex items-center gap-1 shadow-lg">
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                  <span>4.9 RATED</span>
                </div>

                {/* Bottom Overlay Card with Biryani & Filter Coffee */}
                <div className="absolute bottom-4 left-4 right-4 backdrop-blur-md bg-[#2A1B13]/90 text-white border border-[#38261C] rounded-2xl p-3 flex items-center justify-between shadow-2xl">
                  <div className="flex items-center gap-3">
                    <img
                      src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=200&q=80"
                      alt="Chicken Dum Biryani"
                      className="w-12 h-12 rounded-xl object-cover border border-[#FF991C]"
                    />
                    <div>
                      <div className="text-xs font-cyber font-bold text-white flex items-center gap-1">
                        CHICKEN DUM BIRYANI <Sparkles className="w-3 h-3 text-[#FF991C]" />
                      </div>
                      <div className="text-[11px] text-[#FFB357] font-mono font-bold">₹249 • 20 MIN DISPATCH</div>
                    </div>
                  </div>

                  <button 
                    onClick={onExploreClick}
                    className="px-3.5 py-2 rounded-xl bg-[#FF991C] text-black font-cyber font-black text-[11px] hover:bg-[#FFB357] transition-all shadow-glow-orange-sm flex-shrink-0"
                  >
                    ORDER NOW
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
