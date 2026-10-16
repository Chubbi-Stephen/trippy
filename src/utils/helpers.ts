import { CartItem, CustomerInfo } from '../types';

export function formatCurrency(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG');
}

/**
 * Returns the effective selling price for a product.
 * If status is 'discount' and discountPrice is set, returns discountPrice.
 */
export function getEffectivePrice(product: { price: number; discountPrice?: number; status: string }): number {
  if (product.status === 'discount' && product.discountPrice != null) {
    return product.discountPrice;
  }
  return product.price;
}

export function generateWhatsAppMessage(
  items: CartItem[],
  customer: CustomerInfo,
  total: number,
  storeName: string
): string {
  let message = `🎨 New Order — ${storeName}\n\n`;
  message += `👤 Customer Details\n`;
  message += `Name: ${customer.fullName}\n`;
  message += `Phone: ${customer.phone}\n`;
  message += `Address: ${customer.address}\n\n`;
  message += `🖼️ Order Summary\n\n`;

  items.forEach((item) => {
    const effectivePrice = getEffectivePrice(item.product);
    const itemTotal = effectivePrice * item.quantity;
    message += `• ${item.product.name}`;
    if (item.product.medium) message += ` (${item.product.medium})`;
    message += ` — Qty: ${item.quantity} × ${formatCurrency(effectivePrice)}`;
    if (item.quantity > 1) {
      message += ` = ${formatCurrency(itemTotal)}`;
    }
    message += `\n`;
  });

  message += `\n💰 Total: ${formatCurrency(total)}\n`;

  if (customer.notes.trim()) {
    message += `\n📝 Note: ${customer.notes}\n`;
  }

  return message;
}

export function getWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanNumber = phoneNumber.replace(/[^0-9+]/g, '').replace('+', '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function generateOrderId(): string {
  return (
    'ORD-' +
    Date.now().toString(36).toUpperCase() +
    '-' +
    Math.random().toString(36).substring(2, 6).toUpperCase()
  );
}

export function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?[0-9]{10,15}$/.test(cleaned);
}
