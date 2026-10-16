import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore, selectCartTotal, selectCartCount } from '../store/cartStore';
import { formatCurrency, getEffectivePrice } from '../utils/helpers';

export default function CartSidebar() {
  const navigate = useNavigate();
  const isOpen = useCartStore((s) => s.isOpen);
  const items = useCartStore((s) => s.items);
  const closeCart = useCartStore((s) => s.closeCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const cartTotal = useCartStore(selectCartTotal);
  const cartCount = useCartStore(selectCartCount);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] transition-opacity duration-500"
        style={{
          background: 'rgba(10,10,10,0.5)',
          backdropFilter: 'blur(4px)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className="fixed top-0 right-0 bottom-0 z-[70] flex flex-col"
        style={{
          width: '100%',
          maxWidth: '420px',
          background: 'var(--paper)',
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.45s cubic-bezier(0.19,1,0.22,1)',
          borderLeft: '1px solid var(--ash-light)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: '1px solid var(--ash-light)' }}
        >
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: '1.4rem',
                color: 'var(--ink)',
                lineHeight: 1,
              }}
            >
              Your Cart
            </h2>
            <p
              className="mt-1 text-[11px] uppercase tracking-[0.15em]"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)' }}
            >
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            id="cart-close-btn"
            onClick={closeCart}
            className="p-2 transition-opacity duration-300 hover:opacity-50"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" strokeWidth={1.5} style={{ color: 'var(--ink)' }} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <ShoppingBag className="w-10 h-10 mb-5" strokeWidth={1} style={{ color: 'var(--ash-light)' }} />
              <p
                style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1.2rem', color: 'var(--ink)' }}
              >
                Your cart is empty
              </p>
              <p
                className="mt-2 text-sm"
                style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 300 }}
              >
                Add a work to begin.
              </p>
              <button
                onClick={() => { closeCart(); navigate('/shop'); }}
                className="mt-8 px-6 py-3 text-xs uppercase tracking-[0.15em] transition-opacity duration-300 hover:opacity-70"
                style={{
                  fontFamily: 'var(--font-body)',
                  background: 'var(--ink)',
                  color: 'var(--white)',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                }}
              >
                Browse Shop
              </button>
            </div>
          ) : (
            items.map((item) => {
              const effectivePrice = getEffectivePrice(item.product);
              const isDiscount = item.product.status === 'discount';
              return (
                <div
                  key={item.id}
                  className="flex gap-4"
                  style={{ paddingBottom: '1.25rem', borderBottom: '1px solid var(--ash-light)' }}
                >
                  {/* Thumbnail */}
                  <div
                    className="flex-shrink-0 overflow-hidden rounded-md"
                    style={{
                      width: '72px',
                      height: '90px',
                      background: 'var(--ash-light)',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.12)',
                    }}
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="line-clamp-2 mb-0.5"
                      style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '1rem', color: 'var(--ink)', lineHeight: 1.1 }}
                    >
                      {item.product.name}
                    </p>
                    {item.product.medium && (
                      <p
                        className="text-[10px] italic mb-2"
                        style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)' }}
                      >
                        {item.product.medium}
                      </p>
                    )}

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 mb-3">
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '1rem', color: 'var(--ink)' }}>
                        {formatCurrency(effectivePrice)}
                      </span>
                      {isDiscount && (
                        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.7rem', color: 'var(--ash)', textDecoration: 'line-through' }}>
                          {formatCurrency(item.product.price)}
                        </span>
                      )}
                    </div>

                    {/* Qty controls */}
                    <div className="flex items-center justify-between">
                      <div
                        className="flex items-center"
                        style={{ border: '1px solid var(--ash-light)' }}
                      >
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2.5 py-1.5 transition-opacity duration-200 hover:opacity-50"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.5} style={{ color: 'var(--ink)' }} />
                        </button>
                        <span
                          className="w-6 text-center text-sm"
                          style={{ fontFamily: 'var(--font-body)', color: 'var(--ink)', fontWeight: 500 }}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2.5 py-1.5 transition-opacity duration-200 hover:opacity-50"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.5} style={{ color: 'var(--ink)' }} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 transition-opacity duration-200 hover:opacity-50"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: 'var(--ash)' }} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div
            className="px-6 py-5 space-y-4"
            style={{ borderTop: '1px solid var(--ash-light)' }}
          >
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 300 }}>
                  Subtotal
                </span>
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--ink)', fontWeight: 500 }}>
                  {formatCurrency(cartTotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 300 }}>
                  Delivery
                </span>
                <span style={{ fontFamily: 'var(--font-body)', color: 'var(--ash)', fontWeight: 300, fontStyle: 'italic' }}>
                  To be agreed
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline pt-3" style={{ borderTop: '1px solid var(--ash-light)' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', color: 'var(--ink)', fontWeight: 400 }}>
                Total
              </span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', color: 'var(--ink)', fontWeight: 500 }}>
                {formatCurrency(cartTotal)}
              </span>
            </div>

            <button
              id="proceed-to-checkout-btn"
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-3 py-4 text-xs uppercase tracking-[0.15em] group transition-all duration-300 hover:opacity-90 rounded-md"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                background: 'var(--ink)',
                color: 'var(--white)',
                letterSpacing: '0.15em',
                borderRadius: '8px',
                boxShadow: '0 6px 20px -2px rgba(0, 0, 0, 0.35)',
              }}
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4 transition-transform duration-400 group-hover:translate-x-1" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
