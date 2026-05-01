import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, RefreshCw, MessageCircle } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import ShoeCard from '../components/ShoeCard';
import { useProductStore } from '../store/productStore';

const categories = [
  {
    name: 'Sneakers',
    emoji: '👟',
    desc: 'Street-ready kicks',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Boots',
    emoji: '🥾',
    desc: 'Rugged & refined',
    gradient: 'from-amber-600 to-orange-700',
  },
  {
    name: 'Heels',
    emoji: '👠',
    desc: 'Elegant elevation',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    name: 'Loafers',
    emoji: '👞',
    desc: 'Classic comfort',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Sandals',
    emoji: '🩴',
    desc: 'Summer essentials',
    gradient: 'from-cyan-500 to-blue-500',
  },
];

const perks = [
  {
    icon: Truck,
    title: 'Fast Delivery',
    desc: 'Nationwide delivery within 3-5 business days',
  },
  {
    icon: Shield,
    title: 'Authentic Products',
    desc: '100% original branded shoes guaranteed',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    desc: 'Hassle-free returns within 7 days',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Support',
    desc: 'Chat directly with us for any questions',
  },
];

export default function HomePage() {
  const shoes = useProductStore((s) => s.shoes);
  const initializeData = useProductStore((s) => s.initializeData);

  useEffect(() => {
    initializeData();
  }, [initializeData]);

  const featuredShoes = useMemo(
    () => shoes.filter((s) => s.featured).slice(0, 4),
    [shoes]
  );

  const menShoes = useMemo(
    () => shoes.filter((s) => s.gender === 'Men').slice(0, 4),
    [shoes]
  );

  const womenShoes = useMemo(
    () => shoes.filter((s) => s.gender === 'Women').slice(0, 4),
    [shoes]
  );

  return (
    <div>
      {/* Hero */}
      <HeroBanner />

      {/* Perks Bar */}
      <section className="bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((perk) => (
              <div key={perk.title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                  <perk.icon className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {perk.title}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5 hidden sm:block">
                    {perk.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Shop by Category
            </h2>
            <p className="text-gray-500 mt-3 max-w-md mx-auto">
              Find exactly what you're looking for
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/shop?category=${cat.name}`}
                className="group relative overflow-hidden rounded-2xl p-6 sm:p-8 text-center hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}
                />
                <div className="relative">
                  <span className="text-4xl sm:text-5xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                    {cat.emoji}
                  </span>
                  <h3 className="text-white font-bold text-base">{cat.name}</h3>
                  <p className="text-white/70 text-xs mt-1">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredShoes.length > 0 && (
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
                  Featured Collection
                </h2>
                <p className="text-gray-500 mt-2">
                  Our top picks, curated for you
                </p>
              </div>
              <Link
                to="/shop"
                className="hidden sm:inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold text-sm group"
              >
                View All
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredShoes.map((shoe) => (
                <ShoeCard key={shoe.id} shoe={shoe} />
              ))}
            </div>

            <div className="text-center mt-8 sm:hidden">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-amber-600 font-semibold text-sm"
              >
                View All Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Men's Collection */}
      {menShoes.length > 0 && (
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                  For Him
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mt-1">
                  Men's Collection
                </h2>
              </div>
              <Link
                to="/shop?gender=Men"
                className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold text-sm group"
              >
                See All
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menShoes.map((shoe) => (
                <ShoeCard key={shoe.id} shoe={shoe} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Women's Collection */}
      {womenShoes.length > 0 && (
        <section className="py-16 sm:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">
                  For Her
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mt-1">
                  Women's Collection
                </h2>
              </div>
              <Link
                to="/shop?gender=Women"
                className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-semibold text-sm group"
              >
                See All
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {womenShoes.map((shoe) => (
                <ShoeCard key={shoe.id} shoe={shoe} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-900 via-gray-900 to-amber-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Ready to Step Up Your{' '}
            <span className="text-amber-400">Game?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
            Browse our complete collection and order directly via WhatsApp.
            Quick, easy, and personal.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-black px-10 py-4 rounded-2xl font-bold text-base transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/30"
          >
            Browse Collection
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
