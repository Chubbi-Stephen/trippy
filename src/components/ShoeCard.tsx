import { useState } from 'react';
import { ShoppingBag, Check, ChevronDown } from 'lucide-react';
import { Shoe } from '../types';
import { useCartStore } from '../store/cartStore';
import { formatCurrency } from '../utils/helpers';
import toast from 'react-hot-toast';

interface ShoeCardProps {
  shoe: Shoe;
}

export default function ShoeCard({ shoe }: ShoeCardProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [showSizes, setShowSizes] = useState(false);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizes(true);
      toast.error('Please select a size first');
      return;
    }
    addItem(shoe, selectedSize);
    setAdded(true);
    toast.success(`${shoe.name} (UK ${selectedSize}) added to cart!`, {
      icon: '👟',
    });
    setTimeout(() => {
      setAdded(false);
      setSelectedSize(null);
      setShowSizes(false);
    }, 1500);
  };

  const genderColor =
    shoe.gender === 'Men'
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : shoe.gender === 'Women'
      ? 'bg-pink-50 text-pink-700 border-pink-200'
      : 'bg-purple-50 text-purple-700 border-purple-200';

  const categoryColor = 'bg-gray-50 text-gray-600 border-gray-200';

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-amber-200 hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        {!imgError ? (
          <img
            src={shoe.image}
            alt={shoe.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50">
            <span className="text-6xl">👟</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${genderColor}`}
          >
            {shoe.gender}
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${categoryColor}`}
          >
            {shoe.category}
          </span>
        </div>

        {shoe.featured && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-amber-500 text-white shadow-lg shadow-amber-500/30">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-1">
          {shoe.brand}
        </p>
        <h3 className="font-bold text-gray-900 text-base mb-2 leading-tight line-clamp-1">
          {shoe.name}
        </h3>
        <p className="text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed">
          {shoe.description}
        </p>

        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-xl font-bold text-gray-900">
            {formatCurrency(shoe.price)}
          </span>
        </div>

        {/* Size Selector */}
        <div className="mb-4">
          <button
            onClick={() => setShowSizes(!showSizes)}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm border transition-all ${
              selectedSize
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
            }`}
          >
            <span className="font-medium">
              {selectedSize ? `Size UK ${selectedSize}` : 'Select Size'}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                showSizes ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              showSizes ? 'max-h-28 mt-2' : 'max-h-0'
            }`}
          >
            <div className="flex flex-wrap gap-1.5">
              {shoe.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    setShowSizes(false);
                  }}
                  className={`w-10 h-10 rounded-lg text-xs font-semibold border transition-all ${
                    selectedSize === size
                      ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/30'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-amber-300 hover:bg-amber-50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Add to Cart */}
        <button
          onClick={added ? () => openCart() : handleAddToCart}
          disabled={!shoe.inStock}
          className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
            added
              ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
              : !shoe.inStock
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-gray-900 text-white hover:bg-amber-600 hover:shadow-lg hover:shadow-amber-500/30 active:scale-[0.98]'
          }`}
        >
          {added ? (
            <>
              <Check className="w-4 h-4" />
              Added! View Cart
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              {shoe.inStock ? 'Add to Cart' : 'Out of Stock'}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
