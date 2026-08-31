import React, { useState } from 'react';
import { ShoppingBag, MapPin, Flame, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { CHENNAI_LOCATIONS } from '../data/restaurants';

export const Navbar = ({
  currentPage,
  navigateTo,
  toggleCartDrawer,
  onSearchFocus,
  selectedLocation = "Anna Nagar, Chennai",
  setSelectedLocation,
}) => {
  const { totalItemsCount } = useCart();
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#3A2418]/95 border-b border-[#D9B08C]/30 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-18 sm:h-20 flex items-center justify-between gap-4">
        
        {/* LEFT: FOODY Logo & Location */}
        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-[#24150F] border border-[#FF991C]/50 flex items-center justify-center shadow-glow-orange-sm group-hover:border-[#FF991C] group-hover:scale-105 transition-all">
              <Flame className="w-5 h-5 text-[#FF991C] fill-[#FF991C] animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-cyber font-black text-xl tracking-wider text-[#F3DDC7] group-hover:text-[#FF991C] transition-colors">
                FOODY
              </span>
              <span className="text-[9px] font-cyber text-[#E8C6A3] tracking-widest uppercase -mt-1 hidden sm:inline">
                YOUR CRAVINGS, OUR DELIVERY
              </span>
            </div>
          </button>

          {/* Location Selector */}
          <div className="hidden md:flex items-center relative">
            <div className="h-6 w-px bg-[#38261C] mr-4"></div>
            <div className="relative">
              <button 
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#24150F] border border-[#D9B08C]/40 hover:border-[#FF991C]/60 text-xs text-[#F3DDC7] transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-[#FF991C]" />
                <div className="flex flex-col text-left">
                  <span className="text-[9px] text-[#E8C6A3] uppercase font-cyber leading-none">Deliver To</span>
                  <span className="font-medium text-[#F3DDC7] text-xs flex items-center gap-1 mt-0.5">
                    {selectedLocation} <ChevronDown className="w-3 h-3 text-[#FF991C] ml-0.5" />
                  </span>
                </div>
              </button>

              {/* Location Dropdown */}
              {isLocationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-60 bg-[#24150F] border border-[#FF991C]/40 rounded-2xl shadow-2xl py-2 z-50 backdrop-blur-xl">
                  <div className="px-3.5 py-1.5 text-[10px] font-cyber text-[#FF991C] border-b border-[#D9B08C]/25 mb-1 uppercase tracking-wider">
                    SELECT CHENNAI LOCATION
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {CHENNAI_LOCATIONS.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          if (setSelectedLocation) setSelectedLocation(loc);
                          setIsLocationDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between hover:bg-[#3A2418] transition-colors ${
                          selectedLocation === loc ? 'text-[#FF991C] bg-[#FF991C]/10 font-bold' : 'text-[#F3DDC7]'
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
          </div>
        </div>

        {/* MIDDLE: Nav Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <button
            onClick={() => navigateTo('home')}
            className={`transition-colors py-1 relative ${
              currentPage === 'home' 
                ? 'text-[#FF991C] font-semibold' 
                : 'text-[#F3DDC7] hover:text-[#FF991C]'
            }`}
          >
            Discover
            {currentPage === 'home' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#FF991C] shadow-glow-orange-sm rounded-full"></span>
            )}
          </button>

          <button
            onClick={() => {
              navigateTo('home');
              setTimeout(() => {
                const el = document.getElementById('food-grid');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="text-[#F3DDC7] hover:text-[#FF991C] transition-colors"
          >
            Foods
          </button>

          <button
            onClick={() => {
              navigateTo('home');
              setTimeout(() => {
                const el = document.getElementById('live-deals-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="text-[#F3DDC7] hover:text-[#FF991C] transition-colors flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF991C] animate-ping"></span>
            Offers
          </button>
        </nav>

        {/* RIGHT: Cart Drawer Trigger */}
        <div className="flex items-center justify-end gap-3 ml-auto">
          <button
            onClick={toggleCartDrawer}
            className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#24150F] border border-[#FF991C]/40 text-[#F3DDC7] hover:border-[#FF991C] hover:shadow-glow-orange-sm transition-all group"
          >
            <ShoppingBag className="w-4 h-4 text-[#FF991C] group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline font-cyber text-xs font-bold tracking-wider">
              CART
            </span>
            {totalItemsCount > 0 && (
              <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#FF991C] text-black font-cyber text-[11px] font-extrabold shadow-glow-orange-sm">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
};
