import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProductStore } from '../store/productStore';
import { Category, Gender } from '../types';

// Custom SVG Icon Components
const IconProps = ({ className = "w-5 h-5", children }: any) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    {children}
  </svg>
);

const Search = (p: any) => <IconProps {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></IconProps>;
const SlidersHorizontal = (p: any) => <IconProps {...p}><line x1="21" y1="4" x2="14" y2="4"/><line x1="10" y1="4" x2="3" y2="4"/><line x1="21" y1="12" x2="12" y2="12"/><line x1="8" y1="12" x2="3" y2="12"/><line x1="21" y1="20" x2="16" y2="20"/><line x1="12" y1="20" x2="3" y2="20"/><line x1="14" y1="2" x2="14" y2="6"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="16" y1="18" x2="16" y2="22"/></IconProps>;
const X = (p: any) => <IconProps {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></IconProps>;
const Package = (p: any) => <IconProps {...p}><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><polyline points="21 16 12 21 3 16"/><polyline points="3 7 12 12 21 7"/><line x1="12" y1="22.08" x2="12" y2="12"/></IconProps>;

const genderFilters: (Gender | 'All')[] = ['All', 'Men', 'Women', 'Unisex'];
const categoryFilters: (Category | 'All')[] = [
  'All',
  'Sneakers',
  'Boots',
  'Loafers',
  'Heels',
  'Sandals',
  'Watches',
  'Bags',
  'Accessories',
];

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A-Z' },
];

export default function ShopPage() {
  const products = useProductStore((s) => s.products);
  const initializeData = useProductStore((s) => s.initializeData);
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState('');
  const [activeGender, setActiveGender] = useState<Gender | 'All'>('All');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>(
    'All'
  );
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  // Read URL params
  useEffect(() => {
    const g = searchParams.get('gender');
    const c = searchParams.get('category');
    if (g && genderFilters.includes(g as Gender)) {
      setActiveGender(g as Gender);
    }
    if (c && categoryFilters.includes(c as Category)) {
      setActiveCategory(c as Category);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.brand.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q)
      );
    }

    if (activeGender !== 'All') {
      result = result.filter((s) => s.gender === activeGender);
    }

    if (activeCategory !== 'All') {
      result = result.filter((s) => s.category === activeCategory);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return result;
  }, [products, search, activeGender, activeCategory, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setActiveGender('All');
    setActiveCategory('All');
    setSortBy('default');
    setSearchParams({});
  };

  const hasActiveFilters =
    activeGender !== 'All' ||
    activeCategory !== 'All' ||
    search.trim() !== '' ||
    sortBy !== 'default';

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Shop All Apparels
          </h1>
          <p className="text-gray-500 mt-2">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex gap-3">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-4 py-3 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-red-100 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <aside
            className={`w-full lg:w-60 flex-shrink-0 space-y-6 ${
              showFilters
                ? 'block fixed inset-0 z-50 bg-white p-6 overflow-y-auto lg:relative lg:p-0 lg:z-auto'
                : 'hidden lg:block'
            }`}
          >
            {/* Close button on mobile */}
            <div className="flex justify-between items-center lg:hidden mb-4">
              <h3 className="font-bold text-lg">Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                className="p-2 hover:bg-gray-100 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Gender Filter */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 lg:shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
                Gender
              </h3>
              <div className="space-y-1.5">
                {genderFilters.map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      setActiveGender(g);
                      setShowFilters(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      activeGender === g
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    {g === 'All' ? 'All Genders' : g}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="bg-white p-5 rounded-2xl border border-gray-100 lg:shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
                Category
              </h3>
              <div className="space-y-1.5">
                {categoryFilters.map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setActiveCategory(c);
                      setShowFilters(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      activeCategory === c
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'text-gray-600 hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    {c === 'All' ? 'All Categories' : c}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
                  <Package className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  No products found
                </h3>
                <p className="text-gray-500 text-sm mb-6">
                  Try adjusting your filters or search term
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
