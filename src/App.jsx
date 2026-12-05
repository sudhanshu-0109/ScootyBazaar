import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Scooters from './pages/Scooters';
import ProductDetail from './pages/ProductDetail';
import Compare from './pages/Compare';
import EMI from './pages/EMI';
import Seller from './pages/Seller';
import Dealers from './pages/Dealers';

// Modals
import TestRideModal from './components/Modals/TestRideModal';
import BookNowModal from './components/Modals/BookNowModal';
import SearchModal from './components/Modals/SearchModal';
import WishlistDrawer from './components/Modals/WishlistDrawer';

export default function App() {
  // Navigation: 'home' | 'scooters' | 'product' | 'compare' | 'emi' | 'dealers' | 'seller'
  const [activePage, setActivePage] = useState('home');

  // Sub-navigation on hero: 'Introduction' | 'Intelligence' | 'Performance' | 'Charging' | 'Pricing'
  const [activeSubTab, setActiveSubTab] = useState('Introduction');

  // Selected scooter for Product Detail view
  const [selectedProductId, setSelectedProductId] = useState('ather-450x');

  // Initial category for Scooters page
  const [initialCategory, setInitialCategory] = useState(null);

  // Global Wishlist & Compare States
  const [wishlist, setWishlist] = useState(['ather-450x']);
  const [compareList, setCompareList] = useState(['ather-450x', 'honda-activa-110']);

  // Modals state
  const [testRideModalOpen, setTestRideModalOpen] = useState(false);
  const [testRideScooterId, setTestRideScooterId] = useState('ather-450x');

  const [bookNowModalOpen, setBookNowModalOpen] = useState(false);
  const [bookNowScooterId, setBookNowScooterId] = useState('ather-450x');

  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Wishlist toggle
  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from your wishlist');
        return prev.filter(item => item !== id);
      } else {
        showToast('Added to your wishlist!');
        return [...prev, id];
      }
    });
  };

  // Compare toggle
  const toggleCompare = (id) => {
    setCompareList(prev => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from comparison');
        return prev.filter(item => item !== id);
      } else {
        if (prev.length >= 3) {
          showToast('You can compare maximum 3 scooters');
          return prev;
        }
        showToast('Added to comparison!');
        return [...prev, id];
      }
    });
  };

  // Navigation handlers
  const handleOpenProduct = (id) => {
    setSelectedProductId(id);
    setActivePage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExploreCategory = (catId) => {
    setInitialCategory(catId);
    setActivePage('scooters');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCompare = (ids = []) => {
    if (ids.length > 0) {
      setCompareList(ids);
    }
    setActivePage('compare');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTestRide = (id) => {
    setTestRideScooterId(id || selectedProductId);
    setTestRideModalOpen(true);
  };

  const handleOpenBookNow = (id) => {
    setBookNowScooterId(id || selectedProductId);
    setBookNowModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F2] text-[#111111]">
      
      {/* Global Header */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          setInitialCategory(null);
        }}
        wishlistCount={wishlist.length}
        compareCount={compareList.length}
        openSearch={() => setSearchModalOpen(true)}
        openWishlist={() => setWishlistDrawerOpen(true)}
        openSeller={() => setActivePage('seller')}
      />

      {/* Main Page Container with Page Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Home
                activeSubTab={activeSubTab}
                setActiveSubTab={setActiveSubTab}
                onExploreScooters={handleExploreCategory}
                onOpenCompare={handleOpenCompare}
                onSelectProduct={handleOpenProduct}
                onOpenSeller={() => setActivePage('seller')}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                compareList={compareList}
                toggleCompare={toggleCompare}
                onTestRide={handleOpenTestRide}
                onBookNow={handleOpenBookNow}
              />
            </motion.div>
          )}

          {activePage === 'scooters' && (
            <motion.div
              key="scooters"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Scooters
                initialCategory={initialCategory}
                onSelectProduct={handleOpenProduct}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                compareList={compareList}
                toggleCompare={toggleCompare}
              />
            </motion.div>
          )}

          {activePage === 'product' && (
            <motion.div
              key="product"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <ProductDetail
                scooterId={selectedProductId}
                onBackToInventory={() => setActivePage('scooters')}
                onOpenTestRide={handleOpenTestRide}
                onOpenBookNow={handleOpenBookNow}
                onCompare={handleOpenCompare}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            </motion.div>
          )}

          {activePage === 'compare' && (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Compare
                preselectedIds={compareList}
                onSelectProduct={handleOpenProduct}
                onOpenTestRide={handleOpenTestRide}
              />
            </motion.div>
          )}

          {activePage === 'emi' && (
            <motion.div
              key="emi"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <EMI
                onSelectScooter={handleOpenProduct}
                onOpenBookNow={handleOpenBookNow}
              />
            </motion.div>
          )}

          {activePage === 'seller' && (
            <motion.div
              key="seller"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Seller
                onExploreInventory={() => setActivePage('scooters')}
              />
            </motion.div>
          )}

          {activePage === 'dealers' && (
            <motion.div
              key="dealers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Dealers
                onBookTestRide={handleOpenTestRide}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={(page) => setActivePage(page)} />

      {/* Global Modals */}
      <TestRideModal
        isOpen={testRideModalOpen}
        onClose={() => setTestRideModalOpen(false)}
        defaultScooterId={testRideScooterId}
      />

      <BookNowModal
        isOpen={bookNowModalOpen}
        onClose={() => setBookNowModalOpen(false)}
        defaultScooterId={bookNowScooterId}
      />

      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectScooter={handleOpenProduct}
      />

      <WishlistDrawer
        isOpen={wishlistDrawerOpen}
        onClose={() => setWishlistDrawerOpen(false)}
        wishlistIds={wishlist}
        onRemoveFromWishlist={toggleWishlist}
        onSelectScooter={handleOpenProduct}
        onCompare={handleOpenCompare}
      />

      {/* Minimal Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 px-4 py-2.5 rounded-full bg-[#111111] text-white text-[12px] sm:text-[13px] font-bold shadow-xl border border-white/10 flex items-center gap-2 max-w-[calc(100vw-2rem)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF6B00]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

