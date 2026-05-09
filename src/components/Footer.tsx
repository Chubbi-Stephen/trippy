import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white tracking-tight leading-tight">
                  Dness
                </span>
                <span className="text-[10px] font-semibold text-amber-500 uppercase tracking-[0.2em] leading-tight">
                  Apparels
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Your number one destination for premium luxury apparels. We deliver
              style and quality directly to your doorstep.
            </p>
            <div className="flex items-center gap-3">
              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 hover:bg-gradient-to-tr hover:from-purple-600 hover:via-pink-600 hover:to-orange-500 rounded-xl flex items-center justify-center transition-all duration-300 group"
                title="Follow us on Instagram"
              >
                <svg className="w-5 h-5 fill-none stroke-current stroke-2 group-hover:text-white" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 hover:bg-black rounded-xl flex items-center justify-center transition-all duration-300 group"
                title="Follow us on TikTok"
              >
                <svg className="w-5 h-5 fill-current group-hover:text-white" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.03 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-1.13-.32-2.43-.2-3.41.49-.9.63-1.44 1.72-1.38 2.81.01.52.16 1.03.45 1.47.63.93 1.74 1.46 2.85 1.39.59-.05 1.15-.29 1.56-.71.41-.44.61-1.04.62-1.64.02-3.67.02-7.34.02-11.01.01-1.43.01-2.86.01-4.3z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/2348012345678"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 hover:bg-[#25D366] rounded-xl flex items-center justify-center transition-all duration-300 group"
                title="Chat with us on WhatsApp"
              >
                <svg className="w-5 h-5 fill-current group-hover:text-white" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.438 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-500 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-amber-500 transition-colors">All Products</Link>
              </li>
              <li>
                <Link to="/shop?category=Sneakers" className="hover:text-amber-500 transition-colors">Sneakers</Link>
              </li>
              <li>
                <Link to="/shop?category=Watches" className="hover:text-amber-500 transition-colors">Watches</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6">Support</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Delivery Info</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Returns & Refunds</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Track Order</a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-amber-500">📍</span>
                <span>Lagos, Nigeria</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-500">📞</span>
                <span>+234 801 234 5678</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-500">✉️</span>
                <span>support@dnessapparels.com</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-amber-500">⏰</span>
                <span>Open 24/7 Online</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 mt-16 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Dness Apparels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
