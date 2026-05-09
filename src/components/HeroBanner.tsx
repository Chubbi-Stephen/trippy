import { Link } from 'react-router-dom';

// Custom SVG Icon Components
const ArrowRight = (p: any) => (
  <svg className={p.className || "w-5 h-5"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
);

const Sparkles = (p: any) => (
  <svg className={p.className || "w-5 h-5"} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="m12 3 1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3Z"/>
    <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
  </svg>
);

export default function HeroBanner() {
  return (
    <section className="relative pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Animated background blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-amber-400/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-orange-400/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold uppercase tracking-widest mb-8 animate-[fadeIn_0.6s_ease-out]">
            <Sparkles className="w-3.5 h-3.5" />
            New Arrivals are Here
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-gray-900 tracking-tight leading-[0.9] mb-8 animate-[slideUp_0.8s_ease-out]">
            PREMIUM <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-600 to-amber-600">
              APPARELS
            </span>
          </h1>

          <p className="max-w-2xl text-gray-500 text-lg sm:text-xl leading-relaxed mb-12 animate-[fadeIn_1s_ease-out_0.4s_both]">
            Discover our curated collection of luxury shoes, watches, and premium bags. 
            Directly from us to you, with personalized service via WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 animate-[fadeIn_1.2s_ease-out_0.6s_both]">
            <Link
              to="/shop"
              className="w-full sm:w-auto px-10 py-4.5 bg-gray-900 text-white rounded-2xl font-bold text-base hover:bg-amber-600 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/30 flex items-center justify-center gap-2 group"
            >
              Shop Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/2348012345678"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-10 py-4.5 bg-white text-gray-900 border border-gray-200 rounded-2xl font-bold text-base hover:border-amber-400 hover:text-amber-600 transition-all duration-300 flex items-center justify-center gap-2"
            >
              Order on WhatsApp
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 sm:gap-16 mt-20 pt-10 border-t border-gray-100 animate-[fadeIn_1.4s_ease-out_0.8s_both]">
            <div>
              <p className="text-3xl font-black text-gray-900">500+</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">
                Products
              </p>
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900">10k+</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">
                Customers
              </p>
            </div>
            <div>
              <p className="text-3xl font-black text-gray-900">24/7</p>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-1">
                Support
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
