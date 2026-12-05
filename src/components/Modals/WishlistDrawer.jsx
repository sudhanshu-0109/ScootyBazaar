import React from 'react';
import { X, Trash2, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { ALL_SCOOTERS } from '../../data/scooters';

export default function WishlistDrawer({ 
  isOpen, 
  onClose, 
  wishlistIds = [], 
  onRemoveFromWishlist,
  onSelectScooter,
  onCompare 
}) {
  if (!isOpen) return null;

  const wishlistedScooters = ALL_SCOOTERS.filter(s => wishlistIds.includes(s.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-2xs animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-md w-full bg-[#F5F5F2] border-l border-[#DCDCDC] shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-[#DCDCDC] bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 fill-[#FF6B00] text-[#FF6B00]" />
            <h3 className="text-[16px] sm:text-[18px] font-black text-[#111111] tracking-tight">
              MY WISHLIST ({wishlistedScooters.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#777777] hover:text-[#111111] hover:bg-[#F5F5F2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3 sm:space-y-4">
          {wishlistedScooters.length > 0 ? (
            wishlistedScooters.map((scooter) => (
              <div 
                key={scooter.id}
                className="bg-white border border-[#DCDCDC] rounded-xl p-3 sm:p-4 flex gap-3 sm:gap-4 items-center relative group shadow-2xs hover:border-[#111111] transition-all"
              >
                {/* Scooter Thumbnail */}
                <div 
                  onClick={() => {
                    onSelectScooter(scooter.id);
                    onClose();
                  }}
                  className="w-20 h-16 bg-[#F5F5F2] rounded-lg p-1 flex items-center justify-center flex-shrink-0 cursor-pointer"
                >
                  <img
                    src={scooter.image}
                    alt={scooter.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-[#FF6B00] uppercase tracking-wider block">
                    {scooter.brand} • {scooter.fuelType}
                  </span>
                  <h4 
                    onClick={() => {
                      onSelectScooter(scooter.id);
                      onClose();
                    }}
                    className="text-[14px] font-extrabold text-[#111111] truncate cursor-pointer hover:text-[#FF6B00]"
                  >
                    {scooter.name}
                  </h4>
                  <span className="text-[14px] font-black text-[#111111] block mt-0.5">
                    {scooter.formattedPrice}
                  </span>
                </div>

                {/* Remove button */}
                <button
                  onClick={() => onRemoveFromWishlist(scooter.id)}
                  title="Remove from wishlist"
                  className="p-2 text-[#999999] hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="py-20 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-white border border-[#DCDCDC] flex items-center justify-center text-[#999999] mb-4">
                <Heart className="w-7 h-7" />
              </div>
              <h4 className="text-[16px] font-bold text-[#111111] mb-1">Your wishlist is empty</h4>
              <p className="text-[13px] text-[#777777] max-w-xs mb-6">
                Explore popular scooters and click the heart icon to save your favorites for later comparison.
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {wishlistedScooters.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-[#DCDCDC] bg-white space-y-3">
            <button
              onClick={() => {
                onCompare(wishlistedScooters.map(s => s.id));
                onClose();
              }}
              className="w-full py-3 text-[13px] font-bold text-white bg-[#111111] hover:bg-[#FF6B00] rounded-full transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Compare Wishlisted Models</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

