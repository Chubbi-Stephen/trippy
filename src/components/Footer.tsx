import { Link } from 'react-router-dom';
import { Instagram, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--ash)' }}>
      {/* Top rule */}
      <div style={{ borderTop: '1px solid var(--ink-mid)' }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="block mb-6 group" aria-label="Trippy home">
              <span
                className="block transition-opacity duration-300 group-hover:opacity-50"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '2rem', color: 'var(--white)', lineHeight: 1 }}
              >
                Trippy
              </span>
              <span
                className="text-[9px] uppercase tracking-[0.25em] mt-1 block"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--ash-dark)' }}
              >
                Art &amp; Objects
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed mb-8 max-w-xs"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
            >
              Original paintings and limited objects from our studio. Each work is made with intention and nothing is made in excess.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/trippyart"
                target="_blank"
                rel="noopener noreferrer"
                title="Trippy on Instagram"
                className="w-9 h-9 flex items-center justify-center transition-colors duration-300 hover:bg-white"
                style={{ background: 'var(--ink-mid)', color: 'var(--ash)' }}
              >
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a
                href="https://wa.me/2348012345678"
                target="_blank"
                rel="noopener noreferrer"
                title="Chat on WhatsApp"
                className="w-9 h-9 flex items-center justify-center transition-colors duration-300 hover:bg-white"
                style={{ background: 'var(--ink-mid)', color: 'var(--ash)' }}
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Works */}
          <div>
            <h3
              className="text-xs uppercase tracking-[0.2em] mb-6"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
            >
              Works
            </h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: 'All Works', path: '/shop' },
                { label: 'Paintings', path: '/shop?category=Paintings' },
                { label: 'Prints', path: '/shop?category=Prints' },
                { label: 'Playground', path: '/shop?category=Playground' },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="transition-colors duration-300 hover:text-white"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3
              className="text-xs uppercase tracking-[0.2em] mb-6"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
            >
              Info
            </h3>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: 'About Me', path: '/about' },
                { label: 'Commissions', path: '/commissions' },
              ].map((l) => (
                <li key={l.path}>
                  <Link
                    to={l.path}
                    className="transition-colors duration-300 hover:text-white"
                    style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-xs uppercase tracking-[0.2em] mb-6"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 500 }}
            >
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)', lineHeight: 1.6 }}>
                Lagos, Nigeria
              </li>
              <li>
                <a
                  href="https://wa.me/2348012345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-white"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
                >
                  Order on WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@trippyart.com"
                  className="transition-colors duration-300 hover:text-white"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 300, color: 'var(--ash-dark)' }}
                >
                  hello@trippyart.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-16 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[11px]"
          style={{ borderTop: '1px solid var(--ink-mid)' }}
        >
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--ash-dark)', fontWeight: 300 }}>
            &copy; {new Date().getFullYear()} Trippy. All rights reserved.
          </p>
          <p style={{ fontFamily: 'var(--font-body)', color: 'var(--ink-mid)', fontWeight: 300 }}>
            Hand-made in Lagos.
          </p>
        </div>
      </div>
    </footer>
  );
}
