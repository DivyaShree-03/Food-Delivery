import React from 'react';
import { CATEGORIES } from '../data/restaurants';

export const CategoryFilter = ({ selectedCategory, onSelectCategory }) => {
  const handleCategoryClick = (catId) => {
    onSelectCategory(catId);
    setTimeout(() => {
      const el = document.getElementById('food-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="w-full bg-[#E8C6A3] p-6 sm:p-8 rounded-3xl border border-[#D9B08C]/40 shadow-xs">
      <div className="flex items-center justify-between mb-5">
        <div>
          <span className="text-[11px] font-cyber text-[#C96E1A] uppercase tracking-widest block mb-1 font-bold">
            01 // FOOD CATEGORIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#24150F] tracking-tight">
            EXPLORE CHENNAI FOODS
          </h2>
        </div>
        <span className="text-xs text-[#6F574A] font-cyber hidden sm:block font-medium">
          Select cuisine to filter dishes
        </span>
      </div>

      {/* Chips Horizontal Scroll Container */}
      <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-cyber text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 border ${
                isSelected
                  ? 'bg-[#FF991C] text-black border-[#FF991C] shadow-glow-orange-sm scale-[1.02]'
                  : 'bg-[#F3DDC7] text-[#24150F] border-[#D9B08C]/50 hover:border-[#FF991C] hover:text-[#C96E1A]'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
