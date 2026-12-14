/*
 * Plans and message rates, taken from the pricing on the existing bigbrosai.com.
 * Annual billing is 10% off the monthly price.
 */

export const ANNUAL_DISCOUNT = 0.1;

export type Plan = {
  id: 'starter' | 'basic' | 'pro' | 'enterprise';
  name: string;
  monthly: number | null; // INR per month; null = custom
  /** Exact INR price when billed yearly (from the billing system). */
  annualInr?: number;
  /** USD prices for international customers (from the billing system). */
  usd?: { monthly: number; annual: number } | null;
  blurb: string;
  cta: string;
  href: 'signup' | 'sales';
  popular?: boolean;
  inherits?: string;
  /** A feature line, or { inr, usd } when the wording depends on currency. */
  features: Feature[];
};
export type Feature = string | { inr: string; usd: string };
export const featureKey = (f: Feature) => (typeof f === 'string' ? f : f.inr);

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 0,
    usd: { monthly: 0, annual: 0 },
    blurb: 'For small businesses starting with WhatsApp marketing.',
    cta: 'Start for free',
    href: 'signup',
    features: [
      'Free WhatsApp Business API',
      { inr: '₹50 free signup bonus', usd: 'Free signup bonus credit' },
      '1,000 free replies a month per number',
      '300 free emails / day (forever)',
      'Upload & manage contacts',
      'Tags & attributes',
      'Live chat dashboard',
      'Create template messages',
      'Email support',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    monthly: 999,
    annualInr: 10789,
    usd: { monthly: 18, annual: 194.4 },
    blurb: 'For scaling teams who need automation and analytics.',
    cta: 'Get started',
    href: 'signup',
    inherits: 'Everything in Starter, plus',
    features: [
      'Up to 2 campaigns / day',
      '1 owner + 4 free agents',
      { inr: 'Extra agents at ₹99 / user / month', usd: 'Add extra agents any time' },
      'Click-to-WhatsApp ads',
      'Smart audience segregation',
      'Broadcasting & retargeting',
      'Template message APIs',
      '2,400 messages / minute',
      'Shared team inbox',
      '1 GB cloud storage',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 2199,
    annualInr: 23749,
    usd: { monthly: 39, annual: 421.2 },
    blurb: 'For high-volume businesses with advanced needs.',
    cta: 'Get started',
    href: 'signup',
    popular: true,
    inherits: 'Everything in Basic, plus',
    features: [
      'Unlimited campaigns',
      'Campaign budget analytics',
      'Import contacts via CSV',
      'CSV campaign scheduler',
      '5,000 messages / minute',
      'User access control',
      'AI template builder',
      { inr: 'Extra flow slots at ₹250 / slot', usd: 'Add extra flow slots any time' },
      'Dedicated account manager',
      '99.9% SLA guarantee',
      '5 GB cloud storage',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthly: null,
    blurb: 'Unlimited messages, dedicated infrastructure and custom integrations.',
    cta: 'Contact sales',
    href: 'sales',
    inherits: 'Everything in Pro, plus',
    features: ['Unlimited throughput', 'Custom chatbot flows', 'Custom integrations', 'Free blue tick verification', 'Unlimited storage', 'Named account manager'],
  },
];

export const metaRates = [
  { label: 'Marketing', value: '₹0.9999', note: 'Promotions, offers, product updates' },
  { label: 'Utility', value: '₹0.145', note: 'Delivery updates, receipts, reminders' },
  { label: 'Authentication', value: '₹0.145', note: 'OTPs and account verification' },
  { label: 'Service', value: '1,000 free', note: 'Replies per number each month, then Meta’s rate' },
];

type Cell = boolean | string | { inr: string; usd: string };
export type CompareRow = { label: string; hint?: string; values: [Cell, Cell, Cell, Cell] };
export const comparison: { group: string; rows: CompareRow[] }[] = [
  {
    group: 'WhatsApp messaging',
    rows: [
      { label: 'WhatsApp Business API', values: [true, true, true, true] },
      { label: 'Free replies to customers', hint: 'Per WhatsApp number each month. After that, replies are charged at Meta’s rate.', values: ['1,000 / month', '1,000 / month', '1,000 / month', '1,000 / month'] },
      { label: 'Marketing messages', hint: 'Per message, India', values: ['—', '₹0.9999', '₹0.9999', 'Custom'] },
      { label: 'Utility messages', hint: 'Per message, India', values: ['—', '₹0.145', '₹0.145', 'Custom'] },
      { label: 'Authentication messages', hint: 'Per message, India', values: ['—', '₹0.145', '₹0.145', 'Custom'] },
      { label: 'Throughput', values: ['—', '2,400 / min', '5,000 / min', 'Unlimited'] },
    ],
  },
  {
    group: 'Campaigns',
    rows: [
      { label: 'Campaigns per day', values: ['—', '2', 'Unlimited', 'Unlimited'] },
      { label: 'Broadcasting & retargeting', values: [false, true, true, true] },
      { label: 'Smart audience segregation', values: [false, true, true, true] },
      { label: 'CSV campaign scheduler', values: [false, false, true, true] },
      { label: 'Campaign budget analytics', values: [false, false, true, true] },
    ],
  },
  {
    group: 'Contacts',
    rows: [
      { label: 'Create & manage contacts', values: [true, true, true, true] },
      { label: 'Tags', values: ['10', '10', '100', 'Unlimited'] },
      { label: 'Custom attributes', values: ['5', '5', '20', 'Unlimited'] },
      { label: 'Bulk CSV contact import', values: [false, false, true, true] },
      { label: 'Export contacts to CSV', values: [false, false, true, true] },
    ],
  },
  {
    group: 'Chatbot & automation',
    rows: [
      { label: 'Chatbot flows', hint: 'Extra slots available as a paid add-on', values: ['—', { inr: '5 for ₹2,199', usd: 'Paid add-on' }, { inr: '5 for ₹2,199', usd: 'Paid add-on' }, 'Custom'] },
      { label: 'AI template builder', values: [false, false, true, true] },
      { label: 'Click-to-WhatsApp ads', values: [false, true, true, true] },
    ],
  },
  {
    group: 'Team & platform',
    rows: [
      { label: 'Included seats', values: ['1 owner', '1 owner + 4 agents', '1 owner + 4 agents', 'Custom'] },
      { label: 'Extra agents', values: ['—', { inr: '₹99 / user / mo', usd: 'Paid add-on' }, { inr: '₹99 / user / mo', usd: 'Paid add-on' }, 'Custom'] },
      { label: 'User access control', values: [false, false, true, true] },
      { label: 'Blue tick verification', values: ['—', { inr: '₹999 one-time', usd: 'Paid add-on' }, { inr: '₹999 one-time', usd: 'Paid add-on' }, 'Included'] },
      { label: 'Webhooks', values: ['—', { inr: '₹999 / month', usd: 'Paid add-on' }, { inr: '₹999 / month', usd: 'Paid add-on' }, 'Custom'] },
      { label: 'Cloud storage', values: ['—', '1 GB', '5 GB', 'Unlimited'] },
      { label: 'Dedicated account manager', values: [false, false, true, true] },
      { label: '99.9% SLA', values: [false, false, true, true] },
    ],
  },
  {
    group: 'Email',
    rows: [
      { label: 'Free transactional emails', values: ['300 / day', '300 / day', '300 / day', '300 / day'] },
      { label: 'Beyond the free tier', values: [{ inr: '₹0.125 / email', usd: 'Pay as you go' }, { inr: '₹0.125 / email', usd: 'Pay as you go' }, { inr: '₹0.125 / email', usd: 'Pay as you go' }, 'Custom'] },
    ],
  },
];

/** Per-message WhatsApp rates by destination (INR). */
export const countryRates: { market: string; code: string; marketing: string; utility: string; auth: string; authIntl: string }[] = [
  { market: 'India', code: '+91', marketing: '0.9999', utility: '0.1450', auth: '0.1450', authIntl: '3.1298' },
  { market: 'Argentina', code: '+54', marketing: '5.4352', utility: '2.2874', auth: '2.2874', authIntl: '—' },
  { market: 'Brazil', code: '+55', marketing: '5.4970', utility: '0.5981', auth: '0.5981', authIntl: '—' },
  { market: 'Chile', code: '+56', marketing: '7.8162', utility: '1.7585', auth: '1.7585', authIntl: '—' },
  { market: 'Colombia', code: '+57', marketing: '1.0993', utility: '0.0706', auth: '0.0706', authIntl: '—' },
  { market: 'Egypt', code: '+20', marketing: '5.6629', utility: '0.3167', auth: '0.3167', authIntl: '5.7202' },
  { market: 'France', code: '+33', marketing: '7.5588', utility: '2.6393', auth: '2.6393', authIntl: '—' },
  { market: 'Germany', code: '+49', marketing: '12.0088', utility: '4.8386', auth: '4.8386', authIntl: '—' },
  { market: 'Hong Kong', code: '+852', marketing: '6.4397', utility: '2.2867', auth: '2.2867', authIntl: '—' },
  { market: 'Hungary', code: '+36', marketing: '7.5596', utility: '3.0700', auth: '3.0700', authIntl: '—' },
  { market: 'Indonesia', code: '+62', marketing: '3.6133', utility: '2.1979', auth: '2.1979', authIntl: '11.9566' },
  { market: 'Israel', code: '+972', marketing: '3.1045', utility: '0.4662', auth: '0.4662', authIntl: '—' },
  { market: 'Italy', code: '+39', marketing: '6.9847', utility: '2.6369', auth: '2.6369', authIntl: '—' },
  { market: 'Malaysia', code: '+60', marketing: '7.5644', utility: '1.2314', auth: '1.2314', authIntl: '3.6767' },
  { market: 'Mexico', code: '+52', marketing: '2.6828', utility: '0.7471', auth: '0.7471', authIntl: '—' },
  { market: 'Netherlands', code: '+31', marketing: '14.0494', utility: '4.3987', auth: '4.3987', authIntl: '—' },
  { market: 'Nigeria', code: '+234', marketing: '4.5421', utility: '0.5898', auth: '0.5898', authIntl: '6.6042' },
  { market: 'Pakistan', code: '+92', marketing: '4.1620', utility: '0.8800', auth: '0.8800', authIntl: '6.6042' },
  { market: 'Peru', code: '+51', marketing: '6.1843', utility: '1.7594', auth: '1.7594', authIntl: '—' },
  { market: 'Poland', code: '+48', marketing: '3.2105', utility: '1.0702', auth: '1.0702', authIntl: '—' },
  { market: 'Qatar', code: '+974', marketing: '2.9992', utility: '1.0547', auth: '1.0547', authIntl: '—' },
  { market: 'Romania', code: '+40', marketing: '7.5596', utility: '2.5436', auth: '2.5436', authIntl: '—' },
  { market: 'Russia', code: '+7', marketing: '7.0520', utility: '3.5173', auth: '3.5173', authIntl: '—' },
  { market: 'Saudi Arabia', code: '+966', marketing: '4.3945', utility: '0.9401', auth: '0.9401', authIntl: '5.2645' },
  { market: 'Singapore', code: '+65', marketing: '6.4397', utility: '1.4072', auth: '1.4072', authIntl: '—' },
  { market: 'South Africa', code: '+27', marketing: '3.3385', utility: '0.6695', auth: '0.6695', authIntl: '1.7617' },
  { market: 'Spain', code: '+34', marketing: '6.2161', utility: '1.7578', auth: '1.7578', authIntl: '—' },
  { market: 'Turkey', code: '+90', marketing: '0.9587', utility: '0.0792', auth: '0.0792', authIntl: '—' },
  { market: 'United Arab Emirates', code: '+971', marketing: '4.3936', utility: '1.3811', auth: '1.3811', authIntl: '4.4810' },
  { market: 'United Kingdom', code: '+44', marketing: '5.5795', utility: '1.9346', auth: '1.9346', authIntl: '—' },
  { market: 'North America', code: 'Region', marketing: '2.1976', utility: '0.2989', auth: '0.2989', authIntl: '—' },
  { market: 'Rest of Africa', code: 'Region', marketing: '1.9796', utility: '0.3516', auth: '0.3516', authIntl: '—' },
  { market: 'Rest of Asia Pacific', code: 'Region', marketing: '6.7778', utility: '1.0460', auth: '1.0460', authIntl: '—' },
  { market: 'Rest of Central & Eastern Europe', code: 'Region', marketing: '7.5596', utility: '1.8595', auth: '1.8595', authIntl: '—' },
  { market: 'Rest of Latin America', code: 'Region', marketing: '6.5048', utility: '0.9934', auth: '0.9934', authIntl: '—' },
  { market: 'Rest of Middle East', code: 'Region', marketing: '2.9992', utility: '0.7998', auth: '0.7998', authIntl: '—' },
  { market: 'Rest of Western Europe', code: 'Region', marketing: '5.2054', utility: '1.5019', auth: '1.5019', authIntl: '—' },
  { market: 'Other', code: 'Default', marketing: '5.3098', utility: '0.6769', auth: '0.6769', authIntl: '—' },
];

export const terminology = [
  { title: 'Customer service window', body: 'When a customer messages you, a 24-hour window opens and resets with each new message. Inside it you can reply with any kind of message, without a template.' },
  { title: 'Service messages', body: 'Your replies without a template, from your team or a chatbot, inside the customer service window. The first 1,000 delivered each month are free per WhatsApp number; after that Meta charges per message. Messages customers send you are always free.' },
  { title: 'Marketing messages', body: 'Promotions, offers and product updates. Charged per delivered message at Meta’s rate for the customer’s country.' },
  { title: 'Utility messages', body: 'Transactional updates like delivery status, receipts and reminders. Charged per delivered message, including inside a service window.' },
  { title: 'Authentication messages', body: 'One-time passwords for sign-up, login and account recovery. Charged per delivered message.' },
];

export const pricingFaqs = [
  { q: 'Is there a free plan?', a: 'Yes. The Starter plan is free and every new account gets a ₹50 signup bonus to get started.' },
  { q: 'Do emails cost extra?', a: 'Every organisation gets 300 transactional emails per day free — no credit card, no expiry. Beyond that it’s ₹0.125 per email.' },
  { q: 'Are WhatsApp message charges included?', a: 'Platform fees are included in your plan. WhatsApp message charges are billed separately at Meta’s rates — see the country-wise table above.' },
  { q: 'Can I change plans anytime?', a: 'Yes. Upgrades take effect immediately; downgrades apply from the next billing cycle.' },
  { q: 'How does annual billing work?', a: 'Pay yearly and save 10% on Basic and Pro.' },
  { q: 'Do you offer refunds?', a: 'Refunds may be issued after a review of the request. See the refund policy for details.' },
];

/** Per-month price and the amount billed, in the chosen currency. null = custom pricing. */
export function planPriceIn(p: Plan, annual: boolean, c: 'INR' | 'USD'): { perMonth: number; billed: number } | null {
  if (p.monthly === null) return null;
  if (c === 'USD') {
    if (!p.usd) return null;
    return annual ? { perMonth: Math.round((p.usd.annual / 12) * 100) / 100, billed: p.usd.annual } : { perMonth: p.usd.monthly, billed: p.usd.monthly };
  }
  if (p.monthly === 0) return { perMonth: 0, billed: 0 };
  const yearly = p.annualInr ?? Math.round(p.monthly * 12 * (1 - ANNUAL_DISCOUNT));
  return annual ? { perMonth: Math.round(yearly / 12), billed: yearly } : { perMonth: p.monthly, billed: p.monthly };
}

export function planPrice(p: Plan, annual: boolean) {
  if (p.monthly === null) return null;
  if (p.monthly === 0) return 0;
  return annual ? Math.round(p.monthly * (1 - ANNUAL_DISCOUNT)) : p.monthly;
}

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/** Email plans (from the billing system). Starter is free; marketing campaigns need Scale or Volume. */
export const emailPlans = [
  { id: 'starter', name: 'Starter', inr: 0, usd: 0, volume: '300 emails / day', blurb: 'For developers and side projects.', features: ['REST API', '3 days log retention', 'Standard deliverability', 'Community support'] },
  { id: 'scale', name: 'Scale', inr: 2499, usd: 32.99, volume: 'Up to 100,000 emails / month', blurb: 'Transactional email delivery at scale.', popular: true, features: ['Real-time webhooks', 'Inbound parsing', '30 days log retention', '1 dedicated IP', 'Priority API support'] },
  { id: 'volume', name: 'Volume', inr: 8299, usd: 109.55, volume: 'Up to 1,000,000 emails / month', blurb: 'High-volume sending on dedicated infrastructure.', features: ['Multiple dedicated IPs', 'Custom reverse DNS', '99.99% SLA guarantee', 'Deliverability expert', '24/7 phone support'] },
];
