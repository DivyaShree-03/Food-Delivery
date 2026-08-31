import React from 'react';
import { Plus, Minus, Star, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const FoodCard = ({ item, restaurantName }) => {
  const { getItemQuantity, addToCart, removeFromCart } = useCart();
  const quantity = getItemQuantity(item.id);

  return (
    <div className="bg-[#FFF8F0] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border border-[#FEDCBA] hover:border-[#FF991C] transition-all duration-300 group hover:-translate-y-1 shadow-xs hover:shadow-glow-orange">
      
      {/* LEFT: Dish Details */}
      <div className="flex-1 space-y-2">
        <div className="flex items-center gap-2">
          {item.isPopular && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FF991C]/20 border border-[#FF991C]/50 text-[#D97706] text-[10px] font-cyber font-bold uppercase">
              <Flame className="w-3 h-3 fill-[#D97706] text-[#D97706]" /> FOODY PICK
            </span>
          )}
          <span className="text-[11px] text-[#D97706] font-cyber uppercase tracking-wider font-semibold">
            {item.category}
          </span>
        </div>

        <h3 className="font-cyber font-extrabold text-lg text-[#2A1B13] group-hover:text-[#D97706] transition-colors">
          {item.name}
        </h3>

        <div className="flex items-center gap-3">
          <span className="text-base font-black font-mono text-[#D97706]">
            ₹{item.price}
          </span>
          {item.rating && (
            <span className="text-xs text-[#D97706] font-bold flex items-center gap-1 font-cyber">
              <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" /> {item.rating}
            </span>
          )}
          {item.restaurantName && (
            <span className="text-[11px] text-[#6F574A] truncate max-w-[140px] font-medium">
              • {item.restaurantName}
            </span>
          )}
        </div>

        <p className="text-xs sm:text-sm text-[#6F574A] line-clamp-2 leading-relaxed font-medium">
          {item.description}
        </p>
      </div>

      {/* RIGHT: Image & Quantity ADD Controller */}
      <div className="relative w-full sm:w-36 flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-3 flex-shrink-0">
        <div className="relative w-24 h-24 sm:w-32 sm:h-28 rounded-2xl overflow-hidden bg-[#FFF4E6] border border-[#FEDCBA]">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Dynamic Quantity / Add Button */}
        <div className="min-w-[110px]">
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(item, restaurantName || item.restaurantName || "Madras Tiffin House")}
              className="w-full px-4 py-2 rounded-xl bg-[#FF991C] text-black font-cyber font-black text-xs tracking-wider flex items-center justify-center gap-1.5 shadow-glow-orange-sm hover:bg-[#FFB357] transition-all hover:scale-105"
            >
              <span>ADD</span>
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </button>
          ) : (
            <div className="w-full flex items-center justify-between px-2 py-1.5 rounded-xl bg-[#FFF4E6] border border-[#FF991C] shadow-glow-orange-sm text-[#2A1B13]">
              <button
                onClick={() => removeFromCart(item.id)}
                className="w-7 h-7 rounded-lg bg-[#FEDCBA] hover:bg-[#FF991C] hover:text-black flex items-center justify-center text-[#2A1B13] transition-colors"
                title="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
              <span className="font-cyber font-black text-sm text-[#D97706] px-2">
                {quantity}
              </span>
              <button
                onClick={() => addToCart(item, restaurantName || item.restaurantName || "Madras Tiffin House")}
                className="w-7 h-7 rounded-lg bg-[#FEDCBA] hover:bg-[#FF991C] hover:text-black flex items-center justify-center text-[#2A1B13] transition-colors"
                title="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
