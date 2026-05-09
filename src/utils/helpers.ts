import { CartItem, CustomerInfo } from '../types';

export function formatCurrency(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG');
}

export function generateWhatsAppMessage(
  items: CartItem[],
  customer: CustomerInfo,
  total: number,
  storeName: string,
  paymentRef?: string
): string {
  let message = `🛍️ New Order from ${storeName}\n\n`;
  message += `👤 Customer Details\n`;
  message += `Name: ${customer.fullName}\n`;
  message += `Phone: ${customer.phone}\n`;
  message += `Address: ${customer.address}\n\n`;
  message += `📦 Order Summary\n\n`;

  items.forEach((item) => {
    const itemTotal = item.product.price * item.quantity;
    message += `${item.product.name} – Size: ${item.size} – Qty: ${item.quantity} – ${formatCurrency(item.product.price)}`;
    if (item.quantity > 1) {
      message += ` each (${formatCurrency(itemTotal)})`;
    }
    message += `\n`;
  });

  message += `\n💰 Total: ${formatCurrency(total)}\n`;

  if (paymentRef) {
    message += `\n💳 Payment Reference: ${paymentRef}\n`;
    message += `✅ Payment Status: PAID\n`;
  }

  if (customer.notes.trim()) {
    message += `\n📝 Note: ${customer.notes}\n`;
  }

  return message;
}

export function getWhatsAppUrl(
  phoneNumber: string,
  message: string
): string {
  const cleanNumber = phoneNumber.replace(/[^0-9+]/g, '').replace('+', '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function generateOrderId(): string {
  return 'ORD-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?[0-9]{10,15}$/.test(cleaned);
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
