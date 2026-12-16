/**
 * Meta Pixel: tells Meta which ads lead to visits. Sign-ups are sent by the dashboard.
 * Runs only on bigbrosai.com, so local testing doesn't reach Meta. Setting NEXT_PUBLIC_META_PIXEL_ID at
 * build time uses that Pixel on any address instead. The ID is public, not a secret.
 */
const LIVE_PIXEL_ID = '1483845667210812';

function pixelId(): string {
  const custom = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim();
  if (custom) return custom;
  return /(^|\.)bigbrosai\.com$/.test(window.location.hostname) ? LIVE_PIXEL_ID : '';
}

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState: boolean;
};
type PixelWindow = Window & { fbq?: Fbq; _fbq?: Fbq };

/**
 * There is no cookie banner, so people who need to be asked first are left out: visitors in Europe,
 * going by their time zone, and anyone whose browser sends the "do not share my data" signal.
 */
export function mayTrack(): boolean {
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl) return false;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return !/^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta))/.test(zone);
  } catch {
    return false;
  }
}

/** Loads the Pixel once. Returns whether it is in use. */
export function startPixel(): boolean {
  const id = pixelId();
  if (!/^\d+$/.test(id) || !mayTrack()) return false;
  const w = window as PixelWindow;
  if (w.fbq) return true;

  // Meta's own queue: calls wait here until the script has loaded.
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  }) as Fbq;
  fbq.queue = [];
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  // We send page views ourselves, so moving to another page must not send one.
  fbq.disablePushState = true;
  w.fbq = w._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  // Stops Meta from reading buttons and forms by itself. Ours hold names, emails and phone numbers.
  fbq('set', 'autoConfig', false, id);
  fbq('init', id);
  return true;
}

export function trackPageView() {
  if (startPixel()) (window as PixelWindow).fbq?.('track', 'PageView');
}
