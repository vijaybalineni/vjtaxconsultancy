/**
 * Utility Helpers
 */

/**
 * Format Indian Rupee currency (e.g. ₹ 1,50,000)
 */
export function formatINR(amount) {
  if (typeof amount !== 'number') return amount;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format phone string for tel: link (strips spaces and non-digits)
 */
export function formatTelLink(phone) {
  if (!phone) return '';
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+')) return cleaned;
  if (cleaned.startsWith('91') && cleaned.length > 10) return `+${cleaned}`;
  return `+91${cleaned}`;
}

/**
 * Generate formatted WhatsApp link with pre-filled message
 */
export function getWhatsAppLink(phone, message) {
  if (!phone) return '#';
  const cleanPhone = phone.replace(/[^\d]/g, '');
  const targetNumber = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
  const encodedText = message ? encodeURIComponent(message) : '';
  return `https://wa.me/${targetNumber}${encodedText ? `?text=${encodedText}` : ''}`;
}

/**
 * Convert string to URL-friendly slug
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

/**
 * Combine conditional CSS class names
 */
export function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}
