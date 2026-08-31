import React from 'react';
import { Star, Clock, ArrowRight, MapPin } from 'lucide-react';

export const RestaurantCard = ({ restaurant, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(restaurant.id)}
      className="bg-[#FFF8F0] rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between border border-[#FEDCBA] hover:border-[#FF991C] transition-all duration-300 group hover:-translate-y-1 shadow-xs hover:shadow-glow-orange"
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FFF4E6]">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2A1B13]/70 via-transparent to-black/20"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          {restaurant.offer && (
            <span className="px-2.5 py-1 rounded-lg bg-[#FF991C] text-black font-cyber font-black text-[10px] tracking-wider shadow-glow-orange-sm uppercase">
              {restaurant.offer}
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-amber-500/40 text-amber-400 font-cyber font-bold text-[11px] flex items-center gap-1">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{restaurant.rating}</span>
        </div>

        {/* Bottom Sector Tag overlay */}
        <div className="absolute bottom-2 left-3 text-[10px] font-cyber text-white flex items-center gap-1 backdrop-blur-md bg-black/60 px-2 py-0.5 rounded-lg border border-white/20">
          <MapPin className="w-3 h-3 text-[#FF991C]" />
          <span>{restaurant.sector}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-cyber font-black text-base text-[#2A1B13] group-hover:text-[#D97706] transition-colors tracking-wide">
              {restaurant.name}
            </h3>
            <span className="text-xs font-mono font-bold text-[#D97706]">
              {restaurant.priceLevel}
            </span>
          </div>

          <p className="text-xs text-[#6F574A] line-clamp-1 mb-3 font-medium">
            {restaurant.tagline || restaurant.description}
          </p>
        </div>

        {/* Meta Info Footer */}
        <div className="pt-3 border-t border-[#FEDCBA] flex items-center justify-between text-xs">
          <div className="flex items-center gap-3 font-medium">
            <span className="flex items-center gap-1 text-[#D97706] font-cyber text-[11px] font-bold">
              <Clock className="w-3.5 h-3.5 text-[#D97706]" />
              {restaurant.deliveryTime}
            </span>
            <span className="text-[#FEDCBA]">•</span>
            <span className="text-[#6F574A] font-sans">{restaurant.category}</span>
          </div>

          <div className="w-7 h-7 rounded-lg bg-[#FFF4E6] border border-[#FEDCBA] group-hover:border-[#FF991C] group-hover:bg-[#FF991C] group-hover:text-black flex items-center justify-center transition-all">
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>

      </div>
    </div>
  );
};
