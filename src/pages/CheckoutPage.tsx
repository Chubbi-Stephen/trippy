import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MessageCircle,
  User,
  Phone,
  MapPin,
  FileText,
  CheckCircle2,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react';
import { useCartStore, selectCartTotal } from '../store/cartStore';
import { useProductStore } from '../store/productStore';
import { formatCurrency, generateWhatsAppMessage, getWhatsAppUrl, generateOrderId, validatePhone } from '../utils/helpers';
import { CustomerInfo } from '../types';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const cartTotal = useCartStore(selectCartTotal);
  const config = useProductStore((s) => s.config);
  const addOrder = useProductStore((s) => s.addOrder);

  const [orderSent, setOrderSent] = useState(false);
  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<CustomerInfo>>({});

  const validate = (): boolean => {
    const newErrors: Partial<CustomerInfo> = {};

    if (!customer.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (customer.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters';
    }

    if (!customer.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(customer.phone)) {
      newErrors.phone = 'Enter a valid phone number (e.g. +2348012345678)';
    }

    if (!customer.address.trim()) {
      newErrors.address = 'Delivery address is required';
    } else if (customer.address.trim().length < 10) {
      newErrors.address = 'Please enter a more detailed address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isFormValid = useMemo(() => {
    return (
      customer.fullName.trim().length >= 2 &&
      validatePhone(customer.phone) &&
      customer.address.trim().length >= 10
    );
  }, [customer]);

  const handleSendWhatsApp = () => {
    if (!validate()) {
      toast.error('Please fill in all required fields correctly');
      return;
    }

    const message = generateWhatsAppMessage(
      items,
      customer,
      cartTotal,
      config.storeName
    );
    const url = getWhatsAppUrl(config.whatsappNumber, message);

    // Save order
    addOrder({
      id: generateOrderId(),
      items: [...items],
      customer: { ...customer },
      total: cartTotal,
      status: 'pending',
      createdAt: new Date().toISOString(),
    });

    // Open WhatsApp
    window.open(url, '_blank');

    // Show confirmation
    setOrderSent(true);
    clearCart();

    toast.success('Order sent via WhatsApp!');
  };

  const handleInputChange = (field: keyof CustomerInfo, value: string) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Empty cart state
  if (items.length === 0 && !orderSent) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8 text-gray-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500 mb-8">
            Add some shoes to your cart before checking out.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-amber-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  // Order sent confirmation
  if (orderSent) {
    return (
      <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Your order has been sent! 🎉
          </h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            The seller will contact you shortly via WhatsApp to confirm your
            order and arrange delivery. Check your WhatsApp for the
            conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-amber-600 transition-colors"
            >
              Back to Home
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 px-8 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back Link */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 text-sm font-medium mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back
        </button>

        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">
          Checkout
        </h1>
        <p className="text-gray-500 mb-10">
          Complete your order and send it via WhatsApp
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Customer Info */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-amber-500" />
                Customer Details
              </h2>

              <div className="space-y-5">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={customer.fullName}
                      onChange={(e) =>
                        handleInputChange('fullName', e.target.value)
                      }
                      placeholder="e.g. John Doe"
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.fullName
                          ? 'border-red-300 focus:ring-red-500/20 focus:border-red-400'
                          : 'border-gray-200 focus:ring-amber-500/20 focus:border-amber-400'
                      }`}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) =>
                        handleInputChange('phone', e.target.value)
                      }
                      placeholder="e.g. +2348012345678"
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                        errors.phone
                          ? 'border-red-300 focus:ring-red-500/20 focus:border-red-400'
                          : 'border-gray-200 focus:ring-amber-500/20 focus:border-amber-400'
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Delivery Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                    <textarea
                      value={customer.address}
                      onChange={(e) =>
                        handleInputChange('address', e.target.value)
                      }
                      placeholder="e.g. 12 Adeola Street, Victoria Island, Lagos"
                      rows={3}
                      className={`w-full pl-10 pr-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.address
                          ? 'border-red-300 focus:ring-red-500/20 focus:border-red-400'
                          : 'border-gray-200 focus:ring-amber-500/20 focus:border-amber-400'
                      }`}
                    />
                  </div>
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Notes{' '}
                    <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400" />
                    <textarea
                      value={customer.notes}
                      onChange={(e) =>
                        handleInputChange('notes', e.target.value)
                      }
                      placeholder="e.g. Please deliver before Saturday"
                      rows={2}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Complete Your Order
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Click the button below to send your order directly to us via
                WhatsApp. We'll confirm your order and arrange delivery.
              </p>

              <button
                onClick={handleSendWhatsApp}
                disabled={!isFormValid}
                className={`w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 ${
                  isFormValid
                    ? 'bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:shadow-[#25D366]/40 active:scale-[0.98]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <MessageCircle className="w-5 h-5" />
                Send Order via WhatsApp
              </button>

              {!isFormValid && (
                <p className="text-xs text-gray-400 text-center mt-3">
                  Please fill in all required fields to enable the button
                </p>
              )}

              <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-100">
                <p className="text-xs text-green-700 text-center">
                  🔒 Your order will be sent directly to our WhatsApp. No payment
                  required at this step — pay on delivery or negotiate with the
                  seller.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm sticky top-28">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-500" />
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 rounded-xl bg-gray-50"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-white flex-shrink-0">
                      <img
                        src={item.shoe.image}
                        alt={item.shoe.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm truncate">
                        {item.shoe.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Size UK {item.size} · Qty: {item.quantity}
                      </p>
                      <p className="font-bold text-amber-600 text-sm mt-1">
                        {formatCurrency(item.shoe.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">
                    Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)
                  </span>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(cartTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Delivery</span>
                  <span className="text-amber-600 font-medium text-xs">
                    To be confirmed
                  </span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-100">
                  <span className="font-bold text-gray-900 text-lg">Total</span>
                  <span className="font-black text-2xl text-gray-900">
                    {formatCurrency(cartTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
