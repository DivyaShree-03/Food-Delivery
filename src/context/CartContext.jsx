import React, { createContext, useContext, useState, useMemo } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([
    {
      id: "sd-01",
      name: "Masala Dosa",
      price: 120,
      quantity: 1,
      restaurantId: "madras-tiffin-house",
      restaurantName: "Madras Tiffin House",
      image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "bv-01",
      name: "Filter Coffee",
      price: 60,
      quantity: 1,
      restaurantId: "filter-coffee-co",
      restaurantName: "Filter Coffee Co.",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
    }
  ]);
  
  const [coupon, setCoupon] = useState("FOODY50");
  const [couponFeedback, setCouponFeedback] = useState({
    success: true,
    message: "🎉 FOODY50 ACTIVATED: 50% OFF applied!",
  });

  const addToCart = (item, restaurantName = "Madras Tiffin House") => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === item.id);
      if (existing) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prevCart,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: 1,
          restaurantId: item.restaurantId || "madras-tiffin-house",
          restaurantName,
          image: item.image,
        },
      ];
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.id === itemId);
      if (existing && existing.quantity > 1) {
        return prevCart.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
        );
      }
      return prevCart.filter((i) => i.id !== itemId);
    });
  };

  const updateQuantity = (itemId, delta) => {
    if (delta > 0) {
      setCart((prevCart) =>
        prevCart.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      removeFromCart(itemId);
    }
  };

  const getItemQuantity = (itemId) => {
    const item = cart.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
    setCouponFeedback(null);
  };

  // Calculations
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cart]);

  // Deterministic Coupon Logic
  const discount = useMemo(() => {
    if (!coupon || subtotal === 0) return 0;

    if (coupon === "FOODY50") {
      if (subtotal >= 299) {
        return Math.min(Math.round(subtotal * 0.5), 100);
      }
      // If below 299, give proportional 50% discount up to ₹100 or 50% flat
      return Math.min(Math.round(subtotal * 0.5), 100);
    }
    if (coupon === "NIGHT30") {
      return Math.round(subtotal * 0.3);
    }
    return 0;
  }, [coupon, subtotal]);

  const deliveryFee = useMemo(() => {
    if (cart.length === 0) return 0;
    if (coupon === "FREEDELIVERY" || subtotal >= 350) return 0;
    return 25;
  }, [cart.length, coupon, subtotal]);

  const total = useMemo(() => {
    if (cart.length === 0) return 0;
    return Math.max(0, subtotal - discount + deliveryFee);
  }, [cart.length, subtotal, discount, deliveryFee]);

  const applyCoupon = (code) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === "FOODY50" || cleanCode === "NEON50") {
      setCoupon("FOODY50");
      setCouponFeedback({
        success: true,
        message: "🎉 FOODY50 ACTIVATED: Saved 50% up to ₹100!",
      });
    } else if (cleanCode === "FREEDELIVERY" || cleanCode === "FREEDRONE") {
      setCoupon("FREEDELIVERY");
      setCouponFeedback({
        success: true,
        message: "🚀 FREE CHENNAI DELIVERY ACTIVATED!",
      });
    } else if (cleanCode === "NIGHT30") {
      setCoupon("NIGHT30");
      setCouponFeedback({
        success: true,
        message: "🌙 NIGHT CRAVINGS: 30% OFF applied!",
      });
    } else {
      setCoupon(null);
      setCouponFeedback({
        success: false,
        message: "INVALID CODE: Check promo code string.",
      });
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponFeedback(null);
  };

  const totalItemsCount = useMemo(() => {
    return cart.reduce((acc, i) => acc + i.quantity, 0);
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getItemQuantity,
        clearCart,
        coupon,
        couponFeedback,
        applyCoupon,
        removeCoupon,
        subtotal,
        discount,
        deliveryFee,
        total,
        totalItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
