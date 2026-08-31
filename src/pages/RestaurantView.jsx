import React, { useState } from 'react';
import { ArrowLeft, Star, Clock, MapPin, Tag, Sparkles } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { FoodCard } from '../components/FoodCard';

export const RestaurantView = ({ restaurantId, onBack, onCheckout, selectedLocation }) => {
  // Find target restaurant
  const restaurant = RESTAURANTS.find((r) => r.id === restaurantId) || RESTAURANTS[0];
  
  const [activeTab, setActiveTab] = useState("Popular");

  // Menu items filter
  const filteredMenu = activeTab === "Popular"
    ? restaurant.menu.filter(item => item.isPopular || true)
    : restaurant.menu.filter(item => item.category === activeTab);

  return (
    <div className="min-h-screen pb-20 pt-6">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#231812] border border-[#38261C] hover:border-[#FF991C] text-xs font-cyber font-bold text-[#FEDCBA] hover:text-white transition-all mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 text-[#FF991C] group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO DISCOVER</span>
        </button>

        {/* RESTAURANT HEADER BANNER */}
        <div className="relative rounded-3xl overflow-hidden border border-[#38261C] bg-[#231812] mb-8">
          
          {/* Banner Image Backdrop */}
          <div className="relative h-48 sm:h-64 lg:h-72 w-full">
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="w-full h-full object-cover filter brightness-90 contrast-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#231812] via-[#231812]/60 to-transparent"></div>
            
            {/* Top Right Badges */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-xl bg-black/75 backdrop-blur-md border border-amber-500/40 text-amber-400 font-cyber font-black text-xs flex items-center gap-1.5 shadow-lg">
                <Star className="w-4 h-4 fill-amber-400" />
                {restaurant.rating} ({restaurant.reviewsCount} REVIEWS)
              </span>
            </div>
          </div>

          {/* Restaurant Details Overlay Card */}
          <div className="p-6 sm:p-8 -mt-16 sm:-mt-20 relative z-10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-cyber text-[#FF991C] mb-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{restaurant.sector}</span>
                  <span className="text-[#6F574A]">•</span>
                  <Clock className="w-3.5 h-3.5" />
                  <span>{restaurant.deliveryTime} DELIVERY</span>
                  <span className="text-[#6F574A]">•</span>
                  <span className="font-mono text-[#FFB357] font-bold">{restaurant.priceLevel}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-cyber tracking-tight">
                  {restaurant.name}
                </h1>
                
                <p className="text-sm sm:text-base text-[#FEDCBA]/90 mt-2 max-w-2xl leading-relaxed">
                  {restaurant.description}
                </p>
              </div>

              {/* Offer Highlight Box */}
              {restaurant.offer && (
                <div className="flex-shrink-0 flex items-center gap-3 p-3.5 rounded-2xl bg-[#FF991C]/15 border border-[#FF991C]/50 shadow-glow-orange-sm">
                  <Tag className="w-5 h-5 text-[#FF991C] animate-pulse" />
                  <div>
                    <div className="text-[10px] font-cyber text-[#FFB357] uppercase tracking-wider">SPECIAL PROMO</div>
                    <div className="text-xs font-cyber font-black text-[#FF991C]">{restaurant.offer}</div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* MAIN LAYOUT: MENU */}
        <div className="grid grid-cols-1 gap-8 items-start">
          
          {/* MENU AREA */}
          <div className="space-y-6">
            
            {/* Menu Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#38261C]">
              {restaurant.menuCategories.map((cat) => {
                const isActive = activeTab === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`px-5 py-2.5 rounded-xl font-cyber text-xs sm:text-sm font-bold transition-all relative whitespace-nowrap ${
                      isActive
                        ? 'text-black bg-[#FF991C] border border-[#FF991C] shadow-glow-orange-sm'
                        : 'text-[#FEDCBA] hover:text-white hover:bg-[#231812]'
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>

            {/* Menu Heading */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-cyber text-white tracking-wide flex items-center gap-2">
                {activeTab.toUpperCase()} DISHES 
                {activeTab === 'Popular' && <Sparkles className="w-4 h-4 text-[#FF991C]" />}
              </h2>
              <span className="text-xs text-[#6F574A] font-mono">
                {filteredMenu.length} DISHES AVAILABLE
              </span>
            </div>

            {/* Food Cards List */}
            <div className="space-y-4">
              {filteredMenu.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  restaurantName={restaurant.name}
                />
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
