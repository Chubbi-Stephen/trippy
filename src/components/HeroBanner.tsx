import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="Dness Apparels Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />
      <div className="absolute bottom-20 right-40 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl animate-pulse hidden lg:block" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 backdrop-blur-sm border border-amber-500/30 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm font-medium tracking-wide">
              Premium Footwear Collection 2025
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
            Step Into
            <br />
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Your Style
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
            Discover our curated collection of premium shoes for men and women.
            From sneakers to heels, find your perfect pair at unbeatable prices.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2.5 bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/30 active:scale-[0.98] group"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/shop?gender=Women"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300"
            >
              Women's Collection
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-14">
            {[
              { num: '200+', label: 'Products' },
              { num: '5K+', label: 'Happy Customers' },
              { num: '4.9★', label: 'Rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-black text-white">
                  {stat.num}
                </p>
                <p className="text-xs sm:text-sm text-gray-400 font-medium mt-0.5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
