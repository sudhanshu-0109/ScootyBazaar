import React from 'react';
import ProductSubNav from '../components/ProductSubNav';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import PopularScooters from '../components/PopularScooters';
import CompareSection from '../components/CompareSection';
import QuickEMICalculator from '../components/QuickEMICalculator';
import SellerCTA from '../components/SellerCTA';
import { HERO_SLIDES } from '../data/scooters';

export default function Home({
  activeSubTab,
  setActiveSubTab,
  onExploreScooters,
  onOpenCompare,
  onSelectProduct,
  onOpenSeller,
  wishlist,
  toggleWishlist,
  compareList,
  toggleCompare,
  onTestRide,
  onBookNow
}) {
  return (
    <div className="w-full flex flex-col">
      
      {/* Product Sub-Navigation (Right below Main Navbar in Hero experience) */}
      <ProductSubNav
        activeSubTab={activeSubTab}
        setActiveSubTab={setActiveSubTab}
        onTestRide={() => onTestRide()}
        onBookNow={() => onBookNow()}
      />

      {/* Hero Section matching exact reference composition */}
      <Hero
        slides={HERO_SLIDES}
        onExplore={onExploreScooters}
        onCompare={(id) => onOpenCompare([id])}
        onSelectProduct={onSelectProduct}
      />

      {/* Explore By Category */}
      <CategorySection
        onSelectCategory={(catId) => onExploreScooters(catId)}
      />

      {/* Popular Scooters Collection */}
      <PopularScooters
        onViewAll={onExploreScooters}
        onSelectProduct={onSelectProduct}
        wishlist={wishlist}
        toggleWishlist={toggleWishlist}
        compareList={compareList}
        toggleCompare={toggleCompare}
      />

      {/* Editorial Compare Section ("COMPARE BEFORE YOU RIDE.") */}
      <CompareSection
        onOpenCompare={onOpenCompare}
      />

      {/* Instant EMI Estimator Section */}
      <QuickEMICalculator
        onExploreAll={onExploreScooters}
      />

      {/* Marketplace Seller CTA */}
      <SellerCTA
        onOpenSeller={onOpenSeller}
      />

    </div>
  );
}

