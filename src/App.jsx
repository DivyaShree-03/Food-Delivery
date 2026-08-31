import React, { useState } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { RestaurantView } from './pages/RestaurantView';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { CartSidebar } from './components/CartSidebar';

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'restaurant' | 'checkout' | 'success'
  const [selectedRestaurantId, setSelectedRestaurantId] = useState('madras-tiffin-house');
  const [selectedLocation, setSelectedLocation] = useState('Anna Nagar, Chennai');
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  const { clearCart } = useCart();

  const navigateTo = (page, restaurantId = null) => {
    if (restaurantId) {
      setSelectedRestaurantId(restaurantId);
    }
    setCurrentPage(page);
    setIsCartDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRestaurant = (id) => {
    navigateTo('restaurant', id);
  };

  const handleConfirmOrder = (details) => {
    setOrderDetails({
      ...details,
      orderId: `FD-${Math.floor(1000 + Math.random() * 9000)}`,
      restaurantName: selectedRestaurantId === 'madras-tiffin-house' ? 'Madras Tiffin House' : 'Chennai Kitchen',
      location: selectedLocation,
    });
    clearCart();
    navigateTo('success');
  };

  return (
    <div className="min-h-screen bg-[#F3DDC7] text-[#24150F] font-body flex flex-col justify-between selection:bg-[#FF991C] selection:text-black">
      
      {/* STICKY GLASS NAVBAR */}
      <Navbar
        currentPage={currentPage}
        navigateTo={navigateTo}
        toggleCartDrawer={() => setIsCartDrawerOpen(true)}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      {/* MAIN DYNAMIC PAGE CONTENT */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <Home
            onSelectRestaurant={handleSelectRestaurant}
            selectedLocation={selectedLocation}
            setSelectedLocation={setSelectedLocation}
            onOpenCartDrawer={() => setIsCartDrawerOpen(true)}
          />
        )}

        {currentPage === 'restaurant' && (
          <RestaurantView
            restaurantId={selectedRestaurantId}
            onBack={() => navigateTo('home')}
            onCheckout={() => navigateTo('checkout')}
            selectedLocation={selectedLocation}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout
            onBack={() => navigateTo('restaurant', selectedRestaurantId)}
            onConfirmOrder={handleConfirmOrder}
            selectedLocation={selectedLocation}
          />
        )}

        {currentPage === 'success' && (
          <OrderSuccess
            orderDetails={orderDetails}
            onBackToDiscover={() => navigateTo('home')}
          />
        )}
      </main>

      {/* OVERLAY CART DRAWER (Pure drawer overlay, not rendered in document flow) */}
      <CartSidebar
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        onCheckout={() => navigateTo('checkout')}
        onExploreFood={() => {
          navigateTo('home');
          setTimeout(() => {
            const el = document.getElementById('food-grid');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
      />

    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
