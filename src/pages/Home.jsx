import React, { useState, useMemo, useRef } from 'react';
import { Hero } from '../components/Hero';
import { CategoryFilter } from '../components/CategoryFilter';
import { DealSection } from '../components/DealSection';
import { RestaurantCard } from '../components/RestaurantCard';
import { FoodCard } from '../components/FoodCard';
import { Footer } from '../components/Footer';
import { RESTAURANTS, ALL_DISHES } from '../data/restaurants';
import { Zap, AlertCircle, Clock, Star, Flame, Utensils, Sparkles } from 'lucide-react';

export const Home = ({
  onSelectRestaurant,
  selectedLocation,
  setSelectedLocation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  const handleSearchFocus = () => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleExploreClick = () => {
    const el = document.getElementById('food-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickChipClick = (chip) => {
    setSearchQuery(chip);
    setTimeout(() => {
      const el = document.getElementById('food-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  // Popular Dishes (6 featured South Indian items)
  const popularDishes = useMemo(() => {
    return ALL_DISHES.filter(d => d.isPopular);
  }, []);

  // Dish-First Filter logic across ALL_DISHES
  const filteredDishes = useMemo(() => {
    return ALL_DISHES.filter((dish) => {
      // Category check
      const matchesCategory =
        selectedCategory === "All" || dish.category === selectedCategory;

      // Search query check (dish name, category, or restaurant name)
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        (dish.restaurantName && dish.restaurantName.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Filtered Restaurants based on searchQuery or location
  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      const q = searchQuery.toLowerCase().trim();
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.sector.toLowerCase().includes(q) ||
        r.menu.some(m => m.name.toLowerCase().includes(q))
      );
    });
  }, [searchQuery]);

  const quickUnder20 = RESTAURANTS.filter(r => parseInt(r.deliveryTime) <= 20);

  return (
    <div className="min-h-screen bg-[#F3DDC7] space-y-12">
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onExploreClick={handleExploreClick}
        searchInputRef={searchInputRef}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        onQuickChipClick={handleQuickChipClick}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 space-y-14">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <section id="popular-dishes" className="w-full space-y-6 pt-2 bg-[#F3DDC7] rounded-3xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D9B08C]/35 pb-4 gap-2">
            <div>
              <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-widest block mb-1">
                02 // POPULAR DISHES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B13] tracking-tight flex items-center gap-2">
                TOP CHENNAI CRAVINGS <Flame className="w-5 h-5 text-[#FF991C] fill-[#FF991C]" />
              </h2>
            </div>
            <span className="text-xs text-[#6F574A] font-cyber">
              Most ordered dishes in {selectedLocation.split(',')[0]}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularDishes.map((dish) => (
              <FoodCard
                key={dish.id}
                item={dish}
                restaurantName={dish.restaurantName}
              />
            ))}
          </div>
        </section>

        <DealSection />

        <section id="food-grid" className="w-full pt-4 space-y-6 bg-[#F3DDC7] rounded-3xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D9B08C]/35 pb-4 gap-2">
            <div>
              <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-widest block mb-1">
                04 // FOOD GRID
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B13] tracking-tight">
                {selectedCategory === "All" ? "ALL CHENNAI DISHES" : `${selectedCategory.toUpperCase()} DISHES`}
              </h2>
            </div>

            <div className="text-xs font-cyber text-[#6F574A]">
              SHOWING <span className="text-[#D97706] font-bold">{filteredDishes.length}</span> DISHES
            </div>
          </div>

          {filteredDishes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDishes.map((dish) => (
                <FoodCard
                  key={dish.id}
                  item={dish}
                  restaurantName={dish.restaurantName}
                />
              ))}
            </div>
          ) : (
            <div className="py-14 px-4 rounded-3xl bg-[#FFF8F0] border border-[#FEDCBA] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FFF4E6] border border-[#FF991C]/40 flex items-center justify-center text-[#D97706] shadow-glow-orange-sm">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div className="space-y-1 max-w-md">
                <h3 className="font-cyber font-extrabold text-xl text-[#2A1B13] tracking-wide">
                  NO DISHES FOUND
                </h3>
                <p className="text-sm text-[#6F574A]">
                  No dishes match "{searchQuery || selectedCategory}". Try searching for another item like Dosa, Biryani, or Filter Coffee.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-6 py-2.5 rounded-xl bg-[#FF991C] text-black font-cyber font-bold text-xs shadow-glow-orange transition-all hover:scale-105"
              >
                RESET FOOD FILTERS
              </button>
            </div>
          )}
        </section>

        <section id="popular-restaurants" className="w-full pt-4 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#D97706]/25 pb-4 gap-2">
            <div>
              <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-widest block mb-1">
                05 // POPULAR RESTAURANTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B13] tracking-tight">
                TOP RATED KITCHENS NEAR YOU
              </h2>
            </div>
            <div className="text-xs font-cyber text-[#6F574A]">
              {filteredRestaurants.length} RESTAURANTS OPEN
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onSelect={onSelectRestaurant}
              />
            ))}
          </div>
        </section>

        <section className="w-full pt-4 space-y-6 pb-12">
          <div className="border-b border-[#D97706]/25 pb-4">
            <span className="text-[11px] font-cyber text-[#D97706] uppercase tracking-widest block mb-1">
              06 // QUICK DELIVERY
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2A1B13] tracking-tight">
              READY UNDER 20 MINUTES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#FFF4E6] border border-[#FEDCBA] flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#D97706] font-cyber font-bold text-xs">
                  <Clock className="w-4 h-4" />
                  <span>UNDER 20 MINS ETA</span>
                </div>
                <span className="text-[10px] font-cyber px-2.5 py-1 rounded-lg bg-[#FF991C]/15 text-[#D97706] font-bold border border-[#FF991C]/30">FASTEST</span>
              </div>
              <div>
                <h3 className="font-cyber font-bold text-lg text-[#2A1B13]">EXPRESS DISPATCH KITCHENS</h3>
                <p className="text-xs text-[#6F574A] mt-1">
                  Kitchens with dedicated quick-prep counters for ultra-fast local delivery in {selectedLocation.split(',')[0]}.
                </p>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pt-2">
                {quickUnder20.map(r => (
                  <button
                    key={r.id}
                    onClick={() => onSelectRestaurant(r.id)}
                    className="flex-shrink-0 px-3 py-2 rounded-xl bg-[#FFF8F0] border border-[#FEDCBA] hover:border-[#FF991C] text-xs font-cyber font-semibold text-[#2A1B13] flex items-center gap-2"
                  >
                    <span>{r.name}</span>
                    <span className="text-[10px] text-[#D97706]">({r.deliveryTime})</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FFF8F0] border border-[#FEDCBA] flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#D97706] font-cyber font-bold text-xs">
                  <Star className="w-4 h-4 fill-[#D97706]" />
                  <span>CHENNAI FAVORITES (★ 4.8+)</span>
                </div>
                <span className="text-[10px] font-cyber px-2.5 py-1 rounded-lg bg-[#FF991C]/10 text-[#D97706] font-bold border border-[#FF991C]/30">TOP CHOICE</span>
              </div>
              <div>
                <h3 className="font-cyber font-bold text-lg text-[#2A1B13]">HIGHLY RATED KITCHENS</h3>
                <p className="text-xs text-[#6F574A] mt-1">
                  Highest customer approval and authentic taste recipes across Chennai.
                </p>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pt-2">
                {RESTAURANTS.filter(r => r.rating >= 4.8).map(r => (
                  <button
                    key={r.id}
                    onClick={() => onSelectRestaurant(r.id)}
                    className="flex-shrink-0 px-3 py-2 rounded-xl bg-[#FFF4E6] border border-[#FEDCBA] hover:border-[#FF991C] text-xs font-cyber font-semibold text-[#2A1B13] flex items-center gap-2"
                  >
                    <span>{r.name}</span>
                    <span className="text-[10px] text-[#D97706]">★ {r.rating}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer onNavigateSection={(id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }} />
    </div>
  );
};
