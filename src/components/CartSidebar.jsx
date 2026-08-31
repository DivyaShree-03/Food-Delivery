import React, { useEffect, useState } from 'react';
import { ShoppingBag, Plus, Minus, Tag, ArrowRight, Trash2, X, Check, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartSidebar = ({ onCheckout, isOpen, onClose, onExploreFood }) => {
  const {
    cart,
    updateQuantity,
    clearCart,
    coupon,
    couponFeedback,
    applyCoupon,
    removeCoupon,
    subtotal,
    discount,
    deliveryFee,
    total,
  } = useCart();

  const [isMounted, setIsMounted] = useState(false);
  const [inputCoupon, setInputCoupon] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setIsMounted(false);
      return;
    }

    const frame = requestAnimationFrame(() => setIsMounted(true));
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  if (!isOpen && !isMounted) return null;

  const handleApply = (e) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      applyCoupon(inputCoupon);
      setInputCoupon('');
    }
  };

  const handleExploreClick = () => {
    if (onClose) onClose();
    if (onExploreFood) {
      onExploreFood();
    } else {
      const el = document.getElementById('food-grid');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end pointer-events-auto">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#1A120D]/55 backdrop-blur-[2px] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      ></div>

      <aside className={`relative w-[92vw] sm:w-[420px] h-full bg-[#FFF8F0] text-[#2A1B13] border-l border-[#FF991C]/30 shadow-2xl z-50 flex flex-col justify-between overflow-hidden transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex-1 overflow-y-auto">
          <div className="px-5 py-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#FEDCBA]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#FF991C]/20 border border-[#FF991C] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-[#FF991C]" />
                </div>
                <div>
                  <span className="text-[9px] font-cyber text-[#D97706] tracking-widest uppercase block">
                    CHENNAI DISPATCH
                  </span>
                  <h2 className="font-cyber font-black text-xl text-[#2A1B13] tracking-wide">
                    YOUR CART
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="p-2 rounded-xl text-[#6F574A] hover:text-[#D97706] hover:bg-[#FFF4E6] transition-colors"
                    title="Clear cart"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-[#2A1B13] hover:text-[#D97706] hover:bg-[#FFF4E6] transition-colors"
                  title="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {cart.length === 0 ? (
              <div className="py-14 px-4 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 rounded-3xl bg-[#FFF4E6] border border-[#FEDCBA] flex items-center justify-center text-4xl shadow-inner">
                  🍲
                </div>
                <div className="space-y-1">
                  <h3 className="font-cyber font-bold text-[#2A1B13] text-base">
                    Your cart is empty.
                  </h3>
                  <p className="text-xs text-[#6F574A] max-w-[220px] mx-auto">
                    Find something you're craving.
                  </p>
                </div>
                <button
                  onClick={handleExploreClick}
                  className="mt-3 px-6 py-3 rounded-2xl bg-[#FF991C] text-black font-cyber font-black text-xs tracking-wider shadow-glow-orange-sm hover:bg-[#FFB357] transition-all hover:scale-[1.02]"
                >
                  EXPLORE FOOD
                </button>
              </div>
            ) : (
              <div className="py-4 space-y-3 max-h-[360px] overflow-y-auto pr-1 scrollbar-thin">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-[#FFF4E6] border border-[#FEDCBA] hover:border-[#FF991C]/60 transition-colors group"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0 pr-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-[#FEDCBA]"
                      />
                      <div className="min-w-0">
                        <h4 className="font-cyber font-bold text-xs text-[#2A1B13] truncate group-hover:text-[#D97706] transition-colors">
                          {item.name}
                        </h4>
                        <div className="text-xs font-mono font-semibold text-[#D97706]">
                          ₹{item.price * item.quantity}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 bg-[#FFF8F0] px-2.5 py-1.5 rounded-xl border border-[#FEDCBA]">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-5 h-5 rounded flex items-center justify-center text-[#2A1B13] hover:text-[#D97706] hover:bg-[#FFF4E6] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-cyber text-xs font-extrabold text-[#2A1B13] w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-5 h-5 rounded flex items-center justify-center text-[#2A1B13] hover:text-[#D97706] hover:bg-[#FFF4E6] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#FEDCBA] bg-[#FFF8F0] p-5 space-y-4">
            <div>
              {!coupon ? (
                <form onSubmit={handleApply} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-[#D97706]" />
                    <input
                      type="text"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value.toUpperCase())}
                      placeholder="PROMO CODE"
                      className="w-full pl-8 pr-3 py-2 rounded-xl bg-[#FFF4E6] border border-[#FEDCBA] text-xs text-[#2A1B13] font-mono placeholder-[#6F574A] focus:outline-none focus:border-[#FF991C] uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-3.5 py-2 rounded-xl bg-[#FFF4E6] border border-[#FF991C]/50 text-[#D97706] hover:bg-[#FF991C] hover:text-black font-cyber font-bold text-xs transition-all"
                  >
                    APPLY
                  </button>
                </form>
              ) : (
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#ECFDF5] border border-[#86EFAC] text-xs">
                  <div className="flex items-center gap-1.5 text-[#166534] font-cyber font-semibold">
                    <Check className="w-4 h-4" />
                    <span>{coupon} ACTIVATED</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-[#6F574A] hover:text-[#2A1B13] text-[11px] underline font-cyber"
                  >
                    REMOVE
                  </button>
                </div>
              )}

              {!coupon && (
                <button
                  onClick={() => applyCoupon('FOODY50')}
                  className="mt-2 w-full text-left text-[11px] font-cyber text-[#D97706] hover:underline flex items-center justify-between"
                >
                  <span>🎉 Apply FOODY50 (50% OFF up to ₹100)</span>
                  <span className="font-bold">TAP TO APPLY</span>
                </button>
              )}

              {couponFeedback && (
                <p className={`text-[11px] font-mono mt-1.5 ${couponFeedback.success ? 'text-[#15803D]' : 'text-[#B45309]'}`}>
                  {couponFeedback.message}
                </p>
              )}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-[#6F574A] font-sans">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-[#2A1B13]">₹{subtotal}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-[#15803D] font-sans font-semibold">
                  <span>Discount ({coupon})</span>
                  <span className="font-mono">-₹{discount}</span>
                </div>
              )}

              <div className="flex justify-between text-[#6F574A] font-sans">
                <span>Delivery</span>
                <span className="font-mono font-semibold text-[#2A1B13]">
                  {deliveryFee === 0 ? <span className="text-[#D97706] font-bold">FREE</span> : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="pt-2 border-t border-[#FEDCBA] flex justify-between items-center">
                <span className="font-cyber font-bold text-sm text-[#2A1B13]">TOTAL</span>
                <span className="font-cyber font-black text-xl text-[#D97706]">
                  ₹{total}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                if (onClose) onClose();
                if (onCheckout) onCheckout();
              }}
              className="w-full py-3.5 rounded-2xl bg-[#FF991C] hover:bg-[#FFB357] text-black font-cyber font-extrabold text-sm tracking-wider flex items-center justify-center gap-2 shadow-glow-orange transition-all hover:scale-[1.02]"
            >
              <span>CHECKOUT →</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[10px] font-cyber text-[#6F574A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FF991C]" />
              <span>SAFE & SECURE CHENNAI DELIVERY</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
