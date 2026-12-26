/** Single source of truth for contact details used across the site. */
export const COMPANY = {
  name: 'Green Energy Solutions',
  phoneDisplay: '+91 94467 27864',
  phoneHref: 'tel:+919446727864',
  whatsappNumber: '919446727864',
  email: 'manikandanges@gmail.com',
  address: 'Krishna Jayam, Ayyapuram, Kalpathy (PO), Palakkad, Kerala 678003',
  locality: 'Ayyapuram, Kalpathy, Palakkad, Kerala',
  mapsHref:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Green Energy Solution, post, Ayyapuram, Kalpathy, Palakkad, Keralam 678003'),
} as const;

export const DEFAULT_ENQUIRY = "Hi GES! I'm interested in your LED lighting solutions.";

export function whatsappLink(message: string = DEFAULT_ENQUIRY): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function emailLink(subject: string, body: string): string {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
