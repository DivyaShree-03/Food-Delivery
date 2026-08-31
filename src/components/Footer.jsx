import React from 'react';
import { Flame, MapPin, Heart } from 'lucide-react';

export const Footer = ({ onNavigateSection }) => {
  return (
    <footer className="w-full bg-[#3A2418] text-[#F3DDC7] border-t border-[#D9B08C]/20 pt-12 pb-8 mt-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#38261C]">
          
          {/* BRAND COLUMN */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#FF991C]/20 border border-[#FF991C] flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#FF991C] fill-[#FF991C]" />
              </div>
              <div className="flex flex-col">
                <span className="font-cyber font-black text-2xl tracking-wider text-white">
                  FOODY
                </span>
                <span className="text-[10px] font-cyber text-[#FFB357] tracking-widest uppercase -mt-1">
                  YOUR CRAVINGS, OUR DELIVERY
                </span>
              </div>
            </div>

            <p className="text-xs text-[#FEDCBA]/80 max-w-sm leading-relaxed font-medium">
              Chennai's premier food delivery service. Connecting you with authentic South Indian tiffins, wood-fired biryanis, and local street favorites delivered fresh & fast to your doorstep.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#FFB357] font-semibold pt-1">
              <MapPin className="w-4 h-4 text-[#FF991C]" />
              <span>Delivering across Chennai, Tamil Nadu</span>
            </div>
          </div>

          {/* DISCOVER COLUMN */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-cyber text-xs font-bold text-[#FF991C] tracking-wider uppercase">
              DISCOVER
            </h4>
            <ul className="space-y-2 text-xs text-[#FEDCBA]/80 font-medium">
              <li>
                <button 
                  onClick={() => onNavigateSection?.('food-grid')}
                  className="hover:text-[#FF991C] transition-colors"
                >
                  Foods
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection?.('live-deals-section')}
                  className="hover:text-[#FF991C] transition-colors"
                >
                  Offers & Deals
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigateSection?.('popular-restaurants')}
                  className="hover:text-[#FF991C] transition-colors"
                >
                  Restaurants
                </button>
              </li>
            </ul>
          </div>

          {/* SUPPORT COLUMN */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-cyber text-xs font-bold text-[#FF991C] tracking-wider uppercase">
              SUPPORT
            </h4>
            <ul className="space-y-2 text-xs text-[#FEDCBA]/80 font-medium">
              <li><a href="#help" className="hover:text-[#FF991C] transition-colors">Help Center</a></li>
              <li><a href="#contact" className="hover:text-[#FF991C] transition-colors">Contact Us</a></li>
              <li><a href="#faqs" className="hover:text-[#FF991C] transition-colors">Delivery FAQs</a></li>
              <li><a href="#terms" className="hover:text-[#FF991C] transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* FOLLOW COLUMN */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-cyber text-xs font-bold text-[#FF991C] tracking-wider uppercase">
              FOLLOW FOODY
            </h4>
            <div className="flex items-center gap-3">
              <a href="#instagram" className="px-3 py-1.5 rounded-xl bg-[#1A120D] border border-[#38261C] hover:border-[#FF991C] text-xs text-[#FEDCBA] hover:text-[#FF991C] transition-all font-medium">
                Instagram
              </a>
              <a href="#facebook" className="px-3 py-1.5 rounded-xl bg-[#1A120D] border border-[#38261C] hover:border-[#FF991C] text-xs text-[#FEDCBA] hover:text-[#FF991C] transition-all font-medium">
                Facebook
              </a>
              <a href="#x" className="px-3 py-1.5 rounded-xl bg-[#1A120D] border border-[#38261C] hover:border-[#FF991C] text-xs text-[#FEDCBA] hover:text-[#FF991C] transition-all font-medium">
                X (Twitter)
              </a>
            </div>
            <p className="text-[11px] text-[#6F574A] pt-2 font-medium">
              Made with <Heart className="w-3 h-3 text-[#FF991C] inline mx-0.5 fill-[#FF991C]" /> for food lovers in Chennai.
            </p>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6F574A] font-medium">
          <p>© 2026 FOODY. All rights reserved.</p>
          <p className="font-cyber text-[11px]">
            YOUR CRAVINGS, OUR DELIVERY • CHENNAI, TAMIL NADU
          </p>
        </div>

      </div>
    </footer>
  );
};
