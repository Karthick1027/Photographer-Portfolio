import { studio } from './config';

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character] ?? character
));

export const asset = (path: string) => import.meta.env.BASE_URL + path;

export const photoUrl = (file: string, width: number) => asset('photos/' + file + '-' + width + '.webp');

export const formatPrice = new Intl.NumberFormat(studio.pricing.locale, {
  style: 'currency',
  currency: studio.pricing.currency,
  maximumFractionDigits: 0,
}).format;

export function photo(
  image: { file: string; alt: string; widths?: number[]; position?: string; ratio?: number },
  sizes: string,
  eager = false,
) {
  const widths = image.widths ?? [320, 512];
  const largest = widths[widths.length - 1];
  const srcset = widths.map((width) => photoUrl(image.file, width) + ' ' + width + 'w').join(', ');
  const height = Math.round(largest / (image.ratio ?? 1));
  return `<img src="${photoUrl(image.file, largest)}" srcset="${srcset}" sizes="${sizes}"
    width="${largest}" height="${height}" alt="${escapeHtml(image.alt)}"
    ${image.position ? 'style="object-position:' + escapeHtml(image.position) + '"' : ''}
    ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

export function whatsappUrl(message: string) {
  return 'https://wa.me/' + studio.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(message);
}

export const arrow = '<span aria-hidden="true">↗</span>';
export const linkOut = 'target="_blank" rel="noopener noreferrer"';
