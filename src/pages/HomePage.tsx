import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
import { useProductStore } from '../store/productStore';

// Custom SVG Icon Components
const IconProps = ({ className = "w-5 h-5", children }: any) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    {children}
  </svg>
);

const ArrowRight = (p: any) => <IconProps {...p}><path d="M5 12h14M12 5l7 7-7 7"/></IconProps>;
const Truck = (p: any) => <IconProps {...p}><path d="M10 17h4M2 10h12m-2 4h10m-2 4h2m-4-8 4 4-4 4m-2-4h2"/></IconProps>; // Simplified Truck
const Shield = (p: any) => <IconProps {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></IconProps>;
const RefreshCw = (p: any) => <IconProps {...p}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></IconProps>;
const MessageCircle = (p: any) => <IconProps {...p}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></IconProps>;

const categories = [
  {
    name: 'Sneakers',
    image: '/images/men-sneaker-1.jpg',
    count: '120+ Items',
    color: 'from-blue-500/20 to-blue-600/20',
    icon: '👟',
  },
  {
    name: 'Watches',
    image: '/images/watch-1.jpg',
    count: '45+ Items',
    color: 'from-amber-500/20 to-amber-600/20',
    icon: '⌚',
  },
  {
    name: 'Bags',
    image: '/images/bag-1.jpg',
    count: '30+ Items',
    color: 'from-emerald-500/20 to-emerald-600/20',
    icon: '👜',
  },
  {
    name: 'Accessories',
    image: '/images/accessories.jpg',
    count: '80+ Items',
    color: 'from-purple-500/20 to-purple-600/20',
    icon: '🕶️',
  },
];

export default function HomePage() {
  const products = useProductStore((s) => s.products);
  const initializeData = useProductStore((s) => s.initializeData);

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  const featuredProducts = useMemo(
    () => products.filter((p) => p.featured).slice(0, 4),
    [products]
  );
  const menProducts = useMemo(
    () => products.filter((p) => p.gender === 'Men').slice(0, 4),
    [products]
  );
  const womenProducts = useMemo(
    () => products.filter((p) => p.gender === 'Women').slice(0, 4),
    [products]
  );

  return (
    <div className="min-h-screen">
      <HeroBanner />

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-4">
              Shop by Category
            </h2>
            <div className="h-1.5 w-20 bg-amber-500 rounded-full" />
          </div>
          <Link
            to="/shop"
            className="flex items-center gap-2 text-amber-600 font-bold hover:gap-3 transition-all group"
          >
            View All Collections
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/shop?category=${cat.name}`}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity`}
              />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{cat.icon}</span>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
                    {cat.count}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Section */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-4">
              Featured Arrivals
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto font-medium">
              Handpicked premium pieces from our latest collections. Quality and
              style guaranteed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-gray-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-amber-600 hover:shadow-xl hover:shadow-amber-500/20 transition-all active:scale-[0.98]"
            >
              Discover More Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-amber-50 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:rotate-12 transition-all duration-500 shadow-sm">
              <Truck className="w-8 h-8 text-amber-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Fast Delivery</h3>
            <p className="text-gray-500 leading-relaxed">
              Express shipping across Nigeria. Get your items delivered within
              24-48 hours.
            </p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-blue-500 group-hover:rotate-12 transition-all duration-500 shadow-sm">
              <Shield className="w-8 h-8 text-blue-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Quality</h3>
            <p className="text-gray-500 leading-relaxed">
              We only stock 100% authentic and premium quality apparels from top
              brands.
            </p>
          </div>
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 group-hover:rotate-12 transition-all duration-500 shadow-sm">
              <RefreshCw className="w-8 h-8 text-emerald-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Returns</h3>
            <p className="text-gray-500 leading-relaxed">
              Not the right fit? No worries. We offer a seamless return and
              exchange policy.
            </p>
          </div>
        </div>
      </section>

      {/* Men's Collection */}
      <section className="py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-amber-600 font-bold text-sm uppercase tracking-widest mb-2 block">
                For Him
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                Men's Collection
              </h2>
            </div>
            <Link
              to="/shop?gender=Men"
              className="text-gray-500 font-bold hover:text-amber-600 transition-colors flex items-center gap-2"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Women's Collection */}
      <section className="py-20 bg-gray-950 rounded-[3rem] mx-4 sm:mx-8 mb-20 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full" />

        <div className="max-w-7xl mx-auto px-8 sm:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <span className="text-amber-500 font-bold text-sm uppercase tracking-widest mb-2 block">
                For Her
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                Women's Collection
              </h2>
            </div>
            <Link
              to="/shop?gender=Women"
              className="text-gray-400 font-bold hover:text-amber-500 transition-colors flex items-center gap-2"
            >
              Explore Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {womenProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-[3rem] p-12 sm:p-20 shadow-2xl shadow-amber-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full group-hover:scale-150 transition-transform duration-1000" />

          <h2 className="text-4xl sm:text-6xl font-black text-white mb-8 tracking-tight relative z-10 leading-tight">
            Ready to Upgrade <br className="hidden sm:block" /> Your Style?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link
              to="/shop"
              className="bg-white text-gray-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl active:scale-95"
            >
              Shop Now
            </Link>
            <a
              href="https://wa.me/2348012345678"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-800 transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl"
            >
              <MessageCircle className="w-6 h-6 text-green-500" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
