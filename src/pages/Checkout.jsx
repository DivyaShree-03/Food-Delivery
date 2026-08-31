import React, { useState, useEffect } from 'react';
import { ArrowLeft, ShieldCheck, CreditCard, Wallet, Banknote, MapPin, Truck, Check, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Checkout = ({ onBack, onConfirmOrder, selectedLocation = "Anna Nagar, Chennai" }) => {
  const { cart, subtotal, discount, deliveryFee, total } = useCart();

  const [formData, setFormData] = useState({
    name: 'Divya Prakash',
    phone: '+91 98765 43210',
    address: `Flat 402, Block B, ${selectedLocation}`,
    city: 'Chennai',
  });

  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      address: `Flat 402, Block B, ${selectedLocation}`,
    }));
  }, [selectedLocation]);

  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' | 'Card' | 'Cash'
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Delivery address is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onConfirmOrder({
      customer: formData,
      paymentMethod,
    });
  };

  return (
    <div className="min-h-screen pb-24 pt-6 bg-[#F3DDC7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12 space-y-6">
        
        {/* Back button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3A2418] border border-[#D9B08C]/30 hover:border-[#FF991C] text-xs font-cyber font-bold text-[#F3DDC7] hover:text-[#FF991C] transition-all group"
        >
          <ArrowLeft className="w-4 h-4 text-[#FF991C] group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO MENU</span>
        </button>

        {/* Page Header */}
        <div className="border-b border-[#D9B08C]/40 pb-4">
          <span className="text-[11px] font-cyber text-[#C96E1A] uppercase tracking-widest block mb-1">
            05 // CHECKOUT & DISPATCH
          </span>
          <h1 className="text-3xl font-black text-[#24150F] font-cyber tracking-tight flex items-center gap-3">
            CHECKOUT <span className="text-xs px-3 py-1 rounded-lg bg-[#E8C6A3] border border-[#D9B08C]/50 text-[#3A2418]">{selectedLocation}</span>
          </h1>
        </div>

        {/* TWO COLUMN LAYOUT */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Delivery Details & Payment Method */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Delivery Information Box */}
            <div className="p-6 rounded-2xl bg-[#3A2418] border border-[#D9B08C]/25 space-y-4 shadow-[0_10px_30px_rgba(58,36,24,0.12)]">
              <div className="flex items-center justify-between border-b border-[#D9B08C]/25 pb-3">
                <h2 className="font-cyber font-bold text-base text-[#F3DDC7] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF991C]" />
                  DELIVERY DETAILS
                </h2>
                <span className="text-[11px] text-[#E8C6A3] font-cyber">CHENNAI DISPATCH</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#E8C6A3]">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F3DDC7] border text-sm text-[#24150F] placeholder-[#6F574A] focus:outline-none focus:border-[#FF991C] focus:ring-2 focus:ring-[#FF991C]/20 ${
                      errors.name ? 'border-red-500' : 'border-[#D9B08C]/40'
                    }`}
                  />
                  {errors.name && <p className="text-[11px] text-red-400 font-sans">{errors.name}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#E8C6A3]">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter phone number"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F3DDC7] border text-sm text-[#24150F] placeholder-[#6F574A] focus:outline-none focus:border-[#FF991C] focus:ring-2 focus:ring-[#FF991C]/20 ${
                      errors.phone ? 'border-red-500' : 'border-[#D9B08C]/40'
                    }`}
                  />
                  {errors.phone && <p className="text-[11px] text-red-400 font-sans">{errors.phone}</p>}
                </div>

                {/* Full Address */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-medium text-[#E8C6A3]">Delivery Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Street, apartment, building, or area"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F3DDC7] border text-sm text-[#24150F] placeholder-[#6F574A] focus:outline-none focus:border-[#FF991C] focus:ring-2 focus:ring-[#FF991C]/20 ${
                      errors.address ? 'border-red-500' : 'border-[#D9B08C]/40'
                    }`}
                  />
                  {errors.address && <p className="text-[11px] text-red-400 font-sans">{errors.address}</p>}
                </div>

                {/* City */}
                <div className="sm:col-span-2 space-y-1.5">
                  <label className="text-xs font-medium text-[#E8C6A3]">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Chennai"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3DDC7] border border-[#D9B08C]/40 text-sm text-[#24150F] focus:outline-none focus:border-[#FF991C] focus:ring-2 focus:ring-[#FF991C]/20"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Option Selector */}
            <div className="p-6 rounded-2xl bg-[#E8C6A3] border border-[#D9B08C]/50 space-y-3">
              <h2 className="font-cyber font-bold text-base text-[#24150F] flex items-center gap-2 border-b border-[#D9B08C]/50 pb-3">
                <Truck className="w-4 h-4 text-[#C96E1A]" />
                DELIVERY DISPATCH METHOD
              </h2>

              <div className="p-4 rounded-xl bg-[#F3DDC7] border border-[#FF991C]/40 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FF991C] text-black flex items-center justify-center font-bold text-sm">
                    ⚡
                  </div>
                  <div>
                    <div className="font-cyber text-xs font-bold text-[#24150F]">STANDARD CHENNAI EXPRESS DISPATCH</div>
                    <div className="text-[11px] text-[#6F574A]">Estimated Delivery: 20 - 25 MIN</div>
                  </div>
                </div>
                <span className="font-cyber text-xs font-black text-[#C96E1A]">INCLUDED</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="p-6 rounded-2xl bg-[#E8C6A3] border border-[#D9B08C]/50 space-y-4">
              <h2 className="font-cyber font-bold text-base text-[#24150F] flex items-center gap-2 border-b border-[#D9B08C]/50 pb-3">
                <Lock className="w-4 h-4 text-[#C96E1A]" />
                PAYMENT METHOD
              </h2>

              <div className="grid grid-cols-3 gap-3">
                
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-center transition-all ${
                    paymentMethod === 'UPI'
                      ? 'bg-[#E8C6A3] text-[#24150F] border-[#FF991C] shadow-[0_0_0_1px_rgba(255,153,28,0.2)] font-bold'
                      : 'bg-[#F3DDC7] border-[#D9B08C]/40 text-[#24150F] hover:border-[#FF991C]'
                  }`}
                >
                  <Wallet className="w-5 h-5" />
                  <span className="font-cyber text-xs">UPI</span>
                  {paymentMethod === 'UPI' && <Check className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Card')}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-center transition-all ${
                    paymentMethod === 'Card'
                      ? 'bg-[#E8C6A3] text-[#24150F] border-[#FF991C] shadow-[0_0_0_1px_rgba(255,153,28,0.2)] font-bold'
                      : 'bg-[#F3DDC7] border-[#D9B08C]/40 text-[#24150F] hover:border-[#FF991C]'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="font-cyber text-xs">CARD</span>
                  {paymentMethod === 'Card' && <Check className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Cash')}
                  className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 text-center transition-all ${
                    paymentMethod === 'Cash'
                      ? 'bg-[#E8C6A3] text-[#24150F] border-[#FF991C] shadow-[0_0_0_1px_rgba(255,153,28,0.2)] font-bold'
                      : 'bg-[#F3DDC7] border-[#D9B08C]/40 text-[#24150F] hover:border-[#FF991C]'
                  }`}
                >
                  <Banknote className="w-5 h-5" />
                  <span className="font-cyber text-xs">CASH</span>
                  {paymentMethod === 'Cash' && <Check className="w-3.5 h-3.5" />}
                </button>

              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Order Summary & Confirm CTA */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-[#3A2418] border border-[#D9B08C]/25 space-y-5 sticky top-24 shadow-[0_10px_30px_rgba(58,36,24,0.12)]">
              <h2 className="font-cyber font-black text-lg text-[#F3DDC7] border-b border-[#D9B08C]/25 pb-3">
                ORDER SUMMARY
              </h2>

              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-[#F3DDC7]">
                      <span className="w-5 h-5 rounded bg-[#24150F] text-[#FF991C] font-cyber font-bold flex items-center justify-center text-[10px] border border-[#D9B08C]/20">
                        {item.quantity}x
                      </span>
                      <span className="font-medium truncate max-w-[180px]">{item.name}</span>
                    </div>
                    <span className="font-mono font-semibold text-[#F3DDC7]">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#D9B08C]/25 space-y-2 text-xs">
                <div className="flex justify-between text-[#E8C6A3]">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold text-[#F3DDC7]">₹{subtotal}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-[#16A34A] font-semibold">
                    <span>Discount</span>
                    <span className="font-mono">-₹{discount}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#E8C6A3]">
                  <span>Chennai Delivery Fee</span>
                  <span className="font-mono font-semibold text-[#F3DDC7]">
                    {deliveryFee === 0 ? <span className="text-[#FF991C]">FREE</span> : `₹${deliveryFee}`}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#D9B08C]/25 flex justify-between items-center text-base">
                  <span className="font-cyber font-bold text-[#F3DDC7]">TOTAL PAYMENT</span>
                  <span className="font-cyber font-black text-2xl text-[#FF991C]">
                    ₹{total}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-[#FF991C] hover:bg-[#C96E1A] text-[#24150F] font-cyber font-black text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(255,153,28,0.25)] transition-all hover:scale-[1.02]"
              >
                <span>CONFIRM ORDER</span>
                <Check className="w-4 h-4 stroke-[3]" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#E8C6A3] text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FF991C]" />
                <span>Secure food delivery checkout simulation.</span>
              </div>

            </div>

          </div>

        </form>

      </div>
    </div>
  );
};
