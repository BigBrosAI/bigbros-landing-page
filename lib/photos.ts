/*
 * Lifestyle photos used across the site. The people are generated, not customers or staff:
 * never pair a photo with a testimonial, a name or a result, and never present them as the team.
 */
export type PhotoKey = 'clinic' | 'coaching' | 'realestate' | 'cafe' | 'ecommerce' | 'support' | 'street';

export type Photo = {
  alt: string;
  width: number;
  height: number;
  /** object-position that keeps the subject in frame when the photo is cropped. */
  focus: string;
  /** Small product card laid over the photo. Example data, like the demos. */
  chip: { title: string; text: string };
};

const landscape = { width: 1600, height: 1205 };

export const photos: Record<PhotoKey, Photo> = {
  clinic: { ...landscape, alt: 'A clinic receptionist replying to a patient on a phone', focus: '78% 40%', chip: { title: 'Appointment booked', text: 'Reminder scheduled' } },
  coaching: { ...landscape, alt: 'A teacher talking with students in a classroom', focus: '45% 40%', chip: { title: 'Demo class booked', text: 'Saturday, 11 am' } },
  realestate: { ...landscape, alt: 'An agent showing a flat to a couple', focus: '55% 40%', chip: { title: 'Site visit confirmed', text: 'Location shared' } },
  cafe: { ...landscape, alt: 'A café owner checking orders on a phone', focus: '50% 30%', chip: { title: 'New order', text: 'Paid in the chat' } },
  ecommerce: { ...landscape, alt: 'An online shop owner packing an order', focus: '55% 35%', chip: { title: 'Order packed', text: 'Update sent' } },
  support: { ...landscape, alt: 'A support agent with a headset helping a customer', focus: '50% 30%', chip: { title: 'Chat assigned', text: 'Shared inbox' } },
  street: { width: 1600, height: 903, alt: 'A shopper smiling at a message on their phone', focus: '80% 30%', chip: { title: 'New message', text: 'Your order is on its way' } },
};

/** The full size is 1600px wide; `sm` is 900px, for cards. */
export const photoSrc = (key: PhotoKey, size?: 'sm') => `/images/photos/${key}${size ? '-sm' : ''}.webp`;

export const solutionPhotos: Record<string, PhotoKey> = {
  clinics: 'clinic',
  'coaching-institutes': 'coaching',
  'real-estate': 'realestate',
  restaurants: 'cafe',
  ecommerce: 'ecommerce',
};

export const productPhotos: Record<string, PhotoKey> = {
  'whatsapp-business-api': 'cafe',
  'whatsapp-broadcast': 'ecommerce',
  'live-chat': 'support',
  'chatbot-builder': 'coaching',
  automation: 'clinic',
  'whatsapp-forms': 'realestate',
  'whatsapp-payments': 'cafe',
  'click-to-whatsapp-ads': 'street',
  'email-api': 'ecommerce',
  analytics: 'support',
};
