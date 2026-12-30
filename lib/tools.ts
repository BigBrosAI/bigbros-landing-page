import type { LucideIcon } from 'lucide-react';
import { Calculator, Code2, FileCheck2, ImageIcon, IndianRupee, LetterText, Link2, ListChecks, MessagesSquare, PackageX, QrCode, ShieldCheck, Tags, TrendingUp, Type, Users } from 'lucide-react';

export type Tool = {
  slug: string;
  name: string;
  short: string;
  icon: LucideIcon;
  seo: { title: string; description: string };
  intro: string;
  how: string[];
  faqs: { q: string; a: string }[];
  /** Shown right under the tool: how BigBrosAI does this job automatically. */
  upsell: { title: string; body: string; product: string };
};

export const tools: Tool[] = [
  {
    slug: 'whatsapp-link-generator',
    name: 'WhatsApp Link Generator',
    short: 'Create a wa.me click-to-chat link with a pre-filled message.',
    icon: Link2,
    seo: {
      title: 'Free WhatsApp Link Generator (wa.me) with Message',
      description: 'Create a free WhatsApp click-to-chat link with a pre-filled message. Copy the wa.me link or download it as a QR code — no signup needed.',
    },
    intro: 'Turn your WhatsApp number into a link customers can tap to start a chat — with your message already typed.',
    how: ['Pick your country code and enter your WhatsApp number.', 'Type the message you want customers to send.', 'Copy the link, open it to test, or download the QR code.'],
    faqs: [
      { q: 'What is a wa.me link?', a: 'It is WhatsApp’s official click-to-chat link. Anyone who taps it opens a chat with your number, even if they haven’t saved it.' },
      { q: 'Does the number need to be on WhatsApp?', a: 'Yes. The link works for any number registered on WhatsApp, WhatsApp Business or the WhatsApp Business API.' },
      { q: 'Where can I use the link?', a: 'On your website, Instagram bio, Google Business Profile, ads, emails, invoices and printed QR codes.' },
    ],
    upsell: { title: 'Know who taps your link.', body: 'On BigBrosAI, every chat from your link can start a chatbot that greets the customer, asks what they need and tags them, even at 2 AM.', product: 'chatbot-builder' },
  },
  {
    slug: 'whatsapp-qr-code-generator',
    name: 'WhatsApp QR Code Generator',
    short: 'Make a scannable QR that opens a chat with your business.',
    icon: QrCode,
    seo: {
      title: 'Free WhatsApp QR Code Generator',
      description: 'Generate a free WhatsApp QR code that opens a chat with your business and a pre-filled message. Pick colours and download PNG or SVG.',
    },
    intro: 'Print it on menus, packaging, receipts or posters — one scan opens a WhatsApp chat with your business.',
    how: ['Enter your WhatsApp number and an optional message.', 'Choose the QR colour and size.', 'Download it as PNG for print or SVG for design tools.'],
    faqs: [
      { q: 'Do these QR codes expire?', a: 'No. The QR code simply contains your wa.me link, so it works for as long as your number is on WhatsApp.' },
      { q: 'Can I track scans?', a: 'Plain QR codes can’t be tracked. BigBrosAI QR campaigns can start a chatbot flow and tag every contact who scans.' },
      { q: 'PNG or SVG?', a: 'PNG works everywhere. SVG stays sharp at any size, which is best for large prints and design tools.' },
    ],
    upsell: { title: 'Turn scans into tracked leads.', body: 'BigBrosAI QR campaigns start a chatbot flow and tag every contact who scans, so you know which poster or table brought them in.', product: 'chatbot-builder' },
  },
  {
    slug: 'whatsapp-text-formatter',
    name: 'WhatsApp Text Formatter',
    short: 'Bold, italic, strikethrough and monospace with a live preview.',
    icon: Type,
    seo: {
      title: 'WhatsApp Text Formatter — Bold, Italic, Strikethrough',
      description: 'Format WhatsApp messages with bold, italic, strikethrough, monospace, lists and quotes. See a live WhatsApp preview and copy the text.',
    },
    intro: 'Write your message, select text and apply WhatsApp formatting — then copy it straight into WhatsApp or a template.',
    how: ['Type or paste your message.', 'Select text and click Bold, Italic, Strike or Mono.', 'Check the live preview, then copy the formatted text.'],
    faqs: [
      { q: 'How does WhatsApp formatting work?', a: 'Wrap text in symbols: *bold*, _italic_, ~strikethrough~ and ```monospace```. WhatsApp shows the styling and hides the symbols.' },
      { q: 'Does it work in templates?', a: 'Yes. WhatsApp Business API templates support the same bold, italic, strikethrough and monospace formatting.' },
      { q: 'Can I add lists and quotes?', a: 'Yes. Start a line with “- ” or “* ” for a bullet, “1. ” for a numbered list and “> ” for a quote.' },
    ],
    upsell: { title: 'Send it to thousands, not one by one.', body: 'Use your formatted message in a broadcast on the official WhatsApp API, with names filled in and delivery and read reports.', product: 'whatsapp-broadcast' },
  },
  {
    slug: 'whatsapp-pricing-calculator',
    name: 'WhatsApp API Pricing Calculator',
    short: 'Estimate your monthly WhatsApp message cost by country.',
    icon: Calculator,
    seo: {
      title: 'WhatsApp Business API Pricing Calculator (India & Global)',
      description: 'Estimate your monthly WhatsApp Business API cost. Choose a country, enter marketing, utility and authentication messages and add your BigBrosAI plan.',
    },
    intro: 'See what your WhatsApp campaigns will cost before you send them — using Meta’s per-message rates by country.',
    how: ['Choose the country your customers are in.', 'Enter how many marketing, utility and authentication messages you send a month.', 'Add a plan to see your total monthly estimate.'],
    faqs: [
      { q: 'Are customer-service replies charged?', a: 'The first 1,000 replies each month are free per WhatsApp number. After that, Meta charges per delivered reply. Utility templates are charged even inside the 24-hour customer service window.' },
      { q: 'Which rates does this use?', a: 'The same per-message rates shown on our pricing page. Final charges follow Meta’s rates at the time of sending.' },
      { q: 'Is there a markup?', a: 'No. BigBrosAI passes Meta’s message charges through without markup; you pay your plan separately.' },
    ],
    upsell: { title: 'Start on the free plan.', body: 'BigBrosAI\'s Starter plan is free, with 1,000 free replies a month per number and a ₹50 signup bonus. Beyond that, you pay Meta\'s message rates.', product: 'whatsapp-business-api' },
  },
  {
    slug: 'whatsapp-chat-button',
    name: 'WhatsApp Chat Button for Websites',
    short: 'Copy-paste code for a floating WhatsApp button on your site.',
    icon: Code2,
    seo: {
      title: 'Free WhatsApp Chat Button Generator for Websites',
      description: 'Add a floating WhatsApp chat button to any website. Set your number, message, colour and position, preview it and copy the code.',
    },
    intro: 'Let website visitors message you on WhatsApp in one tap. Works on WordPress, Shopify, Wix, Webflow or plain HTML.',
    how: ['Enter your number and the greeting customers will send.', 'Pick the label, colour and corner.', 'Copy the snippet and paste it before </body> on your site.'],
    faqs: [
      { q: 'Does it slow my website down?', a: 'No. It’s a few lines of HTML and CSS with no external scripts or tracking.' },
      { q: 'Where do I paste it on Shopify or WordPress?', a: 'Shopify: Online Store → Themes → Edit code → theme.liquid, before </body>. WordPress: use a header/footer code plugin or your theme’s footer.' },
      { q: 'Can chats go to my whole team?', a: 'With the BigBrosAI shared inbox, chats from the button reach every agent on one number.' },
    ],
    upsell: { title: 'Answer every chat from the button, instantly.', body: 'Connect the button to a BigBrosAI chatbot that replies in seconds and hands over to your team in a shared inbox.', product: 'live-chat' },
  },
  {
    slug: 'whatsapp-template-builder',
    name: 'WhatsApp Template Builder & Checker',
    short: 'Build a template, preview it and catch rejection reasons before you submit.',
    icon: FileCheck2,
    seo: {
      title: 'WhatsApp Template Builder & Approval Checker (Free)',
      description: 'Build WhatsApp Business API message templates with header, variables, footer and buttons. Live preview, character limits and checks for common Meta rejection reasons.',
    },
    intro: 'Write your template, see exactly how customers will see it, and fix the usual reasons Meta rejects templates — before you submit.',
    how: ['Pick a category and write your header, body and footer.', 'Add variables like {{1}} with sample values, and up to three buttons.', 'Fix anything the checker flags, then copy the body or the API JSON.'],
    faqs: [
      { q: 'What are the character limits?', a: 'Header 60, body 1,024, footer 60 and 25 characters per button. The builder counts each one as you type.' },
      { q: 'Why do templates get rejected?', a: 'Common reasons are variables at the start or end of the body, variables out of order or side by side, too many variables for the text, and the wrong category.' },
      { q: 'Can I submit it from here?', a: 'This tool helps you get it right. In BigBrosAI you can submit templates for approval directly — with an AI assistant that writes them for you.' },
    ],
    upsell: { title: 'Submit it for approval in one click.', body: 'Create templates in BigBrosAI, submit them to Meta and send them in campaigns, without copying anything between tools.', product: 'whatsapp-broadcast' },
  },
  {
    slug: 'bulk-whatsapp-link-generator',
    name: 'Bulk WhatsApp Link Generator',
    short: 'Turn a contact list into personalised wa.me links and download a CSV.',
    icon: ListChecks,
    seo: {
      title: 'Bulk WhatsApp Link Generator — Personalised wa.me Links (CSV)',
      description: 'Paste a list of names and numbers and get a personalised WhatsApp click-to-chat link for each one. Copy them all or download a CSV. Free, no signup.',
    },
    intro: 'Paste names and numbers, write one message with {name}, and get a ready-to-send WhatsApp link for every contact.',
    how: ['Paste one contact per line as “name, number”.', 'Write your message — {name} is replaced for each contact.', 'Copy all links or download them as a CSV.'],
    faqs: [
      { q: 'Does this send messages for me?', a: 'No. Each link opens a chat with the message ready; you tap send. To send to thousands at once, use WhatsApp broadcasts on the Business API.' },
      { q: 'Which formats can I paste?', a: 'Comma, tab or semicolon separated — straight from Excel or Google Sheets. Numbers can have spaces, dashes, brackets or a leading 0.' },
      { q: 'Is my contact list uploaded anywhere?', a: 'No. Everything runs in your browser; your contacts never leave your device.' },
    ],
    upsell: { title: 'Skip the links. Message everyone at once.', body: 'Import your list into BigBrosAI and send a personalised broadcast to every contact on the official WhatsApp API.', product: 'whatsapp-broadcast' },
  },
  {
    slug: 'whatsapp-number-formatter',
    name: 'WhatsApp Contact List Cleaner',
    short: 'Format numbers with country codes, remove duplicates and export a CSV.',
    icon: Users,
    seo: {
      title: 'WhatsApp Number Formatter & Contact List Cleaner',
      description: 'Clean a phone number list for WhatsApp broadcasts: add country codes, strip spaces and leading zeros, remove duplicates and invalid numbers, export CSV.',
    },
    intro: 'Paste a messy list of phone numbers and get a clean, de-duplicated list in international format — ready to import for a WhatsApp broadcast.',
    how: ['Paste numbers in any format, one per line or comma-separated.', 'Choose the default country code for numbers without one.', 'Copy the cleaned list or download it as a CSV.'],
    faqs: [
      { q: 'What format does WhatsApp need?', a: 'International format: country code + number, with no spaces, dashes or leading zero — for India, 91 followed by the 10-digit mobile number.' },
      { q: 'Why are some numbers marked invalid?', a: 'They are too short or too long, or (for India) don’t start with 6, 7, 8 or 9 like a mobile number. Landlines can’t receive WhatsApp messages unless they’re on WhatsApp Business.' },
      { q: 'Is my list stored?', a: 'No. Cleaning happens entirely in your browser.' },
    ],
    upsell: { title: 'Your clean list is ready for a broadcast.', body: 'Upload it to BigBrosAI, tag your audience and send a campaign with delivery and read reports.', product: 'whatsapp-broadcast' },
  },
  {
    slug: 'whatsapp-broadcast-roi-calculator',
    name: 'WhatsApp Broadcast ROI Calculator',
    short: 'Estimate revenue and return from a WhatsApp marketing campaign.',
    icon: TrendingUp,
    seo: {
      title: 'WhatsApp Marketing ROI Calculator for Broadcast Campaigns',
      description: 'Estimate the revenue and ROI of a WhatsApp broadcast. Enter contacts, delivery, read, click and conversion rates and order value — with Meta’s per-message cost by country.',
    },
    intro: 'See what a WhatsApp broadcast could earn you — from delivered messages to orders — against the real per-message cost.',
    how: ['Pick your customers’ country and how many contacts you’ll message.', 'Adjust delivery, read, click and conversion rates.', 'Enter your average order value to see revenue, cost and ROI.'],
    faqs: [
      { q: 'What rates should I use?', a: 'WhatsApp messages are typically delivered to over 90% of valid numbers and read by most recipients. Start with the defaults, then use your own campaign data.' },
      { q: 'Is the message cost accurate?', a: 'It uses Meta’s marketing message rate for the selected country, charged per delivered message. Your BigBrosAI plan is separate.' },
      { q: 'How can I improve ROI?', a: 'Segment your audience, personalise with variables, add a clear button and follow up with a chatbot. BigBrosAI tracks conversions per campaign.' },
    ],
    upsell: { title: 'See your real numbers, not estimates.', body: 'BigBrosAI campaign reports show delivered, read and clicked for every broadcast, with budget analytics on Pro.', product: 'analytics' },
  },
  {
    slug: 'whatsapp-business-message-templates',
    name: 'Greeting & Away Message Templates',
    short: 'Ready-to-use greeting, away, quick reply and follow-up messages.',
    icon: MessagesSquare,
    seo: {
      title: 'WhatsApp Business Greeting & Away Message Templates',
      description: 'Free WhatsApp Business message templates: greeting messages, away messages, quick replies and follow-ups for retail, clinics, coaching, real estate and restaurants.',
    },
    intro: 'Copy professional WhatsApp Business messages for greetings, after hours, quick replies and follow-ups — personalised with your business name.',
    how: ['Enter your business name, hours and website.', 'Filter by message type or industry.', 'Copy a message into WhatsApp Business settings or your BigBrosAI inbox.'],
    faqs: [
      { q: 'Where do I set a greeting message?', a: 'In the WhatsApp Business app: Settings → Business tools → Greeting message (or Away message). On BigBrosAI, set them in the inbox automation settings.' },
      { q: 'When is an away message sent?', a: 'Outside the hours you set. Customers get it automatically so they know when to expect a reply.' },
      { q: 'Can these be automated further?', a: 'Yes. With BigBrosAI, a chatbot flow or AI agent can answer the question, not just acknowledge it.' },
    ],
    upsell: { title: 'Send these automatically.', body: 'Set greeting and away messages to go out on their own, or build them into a chatbot that answers the next question too.', product: 'automation' },
  },
  {
    slug: 'upi-qr-code-generator',
    name: 'UPI QR Code Generator',
    short: 'Make a UPI payment QR with your UPI ID and an optional amount.',
    icon: IndianRupee,
    seo: {
      title: 'Free UPI QR Code Generator with Amount',
      description: 'Create a free UPI QR code with your UPI ID, business name and an optional fixed amount. Works with UPI apps. Download it as an image, with no signup.',
    },
    intro: 'Enter your UPI ID to make a payment QR code for your counter, invoice or WhatsApp chat. Add an amount if you want it filled in for the customer.',
    how: ['Enter your UPI ID and the name customers should see.', 'Add an amount and a note, or leave them empty.', 'Download the QR code, test it with a small payment, then share or print it.'],
    faqs: [
      { q: 'Which apps can scan this QR code?', a: 'Apps that support UPI payments, such as Google Pay, PhonePe, Paytm and BHIM. The code uses the standard UPI payment link format.' },
      { q: 'Do you store my UPI ID?', a: 'No. The QR code is made in your browser, and nothing you type is sent to us.' },
      { q: 'Is there a fee?', a: 'The tool is free. The payment goes straight from the customer to your bank account, and we are not part of it.' },
      { q: 'Can I set a fixed amount?', a: 'Yes. Enter an amount and it’s filled in when the customer scans. Leave it empty for a shop counter code.' },
    ],
    upsell: { title: 'Confirm payments automatically', body: 'A static QR can’t tell you who paid. BigBrosAI sends a payment request in the chat and confirms when it’s paid.', product: 'whatsapp-payments' },
  },
  {
    slug: 'whatsapp-qr-poster-maker',
    name: 'WhatsApp QR Poster Maker',
    short: 'Design a printable A4 poster with your WhatsApp QR code.',
    icon: ImageIcon,
    seo: {
      title: 'Free WhatsApp QR Code Poster Maker (A4, Printable)',
      description: 'Make a printable A4 poster with your WhatsApp QR code, business name and message. Choose a colour and download it at print quality, free with no signup.',
    },
    intro: 'Make a poster for your shop counter, clinic desk or stall. Customers scan it and a WhatsApp chat opens with your message already typed.',
    how: ['Enter your WhatsApp number and business name.', 'Write a headline and pick a colour.', 'Download the A4 poster and print it.'],
    faqs: [
      { q: 'What size is the poster?', a: 'A4 at 300 dots per inch, which is good print quality. You can print it smaller for a table stand.' },
      { q: 'Where should I put it?', a: 'Where people wait: the billing counter, reception, tables, the shop window and delivery boxes.' },
      { q: 'Does the QR code expire?', a: 'No. It works as long as your number is on WhatsApp.' },
      { q: 'How do I know which poster worked?', a: 'Make one poster for each place and use a different message on each, such as “Hi, I’m at the Agra store”.' },
    ],
    upsell: { title: 'Reply to every scan at once', body: 'When someone scans your poster, a BigBrosAI chatbot can greet them, answer questions and take the order.', product: 'chatbot-builder' },
  },
  {
    slug: 'whatsapp-character-counter',
    name: 'WhatsApp Character Counter',
    short: 'Check if your message fits WhatsApp template and chat limits.',
    icon: LetterText,
    seo: {
      title: 'WhatsApp Character Counter & Message Limits',
      description: 'Count characters in your WhatsApp message and see if it fits the limits for template body, header, footer, buttons, captions and normal messages.',
    },
    intro: 'Paste your message to see its length and whether it fits each part of a WhatsApp template or chat.',
    how: ['Paste or type your message.', 'See which limits it fits and how much room is left.', 'Shorten it if needed, then copy it.'],
    faqs: [
      { q: 'What is the character limit for a WhatsApp template?', a: 'The body can have up to 1,024 characters. A text header and a footer can have up to 60 each, and button text up to 25.' },
      { q: 'How long can a normal WhatsApp Business API message be?', a: 'A text message can have up to 4,096 characters. Shorter messages are easier to read.' },
      { q: 'Do variables count?', a: 'Yes, and the text that replaces them counts too. Leave some room for long names and addresses.' },
      { q: 'Do emojis count as one character?', a: 'This tool counts most emojis as one, but some are made of several parts and count as more. Leave a small margin.' },
    ],
    upsell: { title: 'Write templates that get approved', body: 'BigBrosAI helps you create templates, preview them and track their approval in one place.', product: 'whatsapp-business-api' },
  },
  {
    slug: 'utm-link-builder',
    name: 'UTM Link Builder for WhatsApp',
    short: 'Add tracking to links so you know which campaign brought visitors.',
    icon: Tags,
    seo: {
      title: 'Free UTM Link Builder for WhatsApp Campaigns',
      description: 'Build UTM links for WhatsApp broadcasts, status, Instagram bio, QR codes and email. See which campaign brings visitors in Google Analytics. Free, no signup.',
    },
    intro: 'Add campaign tracking to any link before you share it, so Google Analytics can show which WhatsApp message brought each visitor.',
    how: ['Paste the link to your page.', 'Choose where you’ll share it and name the campaign.', 'Copy the tracked link and use it in your message.'],
    faqs: [
      { q: 'What is a UTM link?', a: 'It’s a normal link with extra words at the end, such as utm_source=whatsapp. Analytics tools read them to tell you where a visitor came from.' },
      { q: 'Why do I need this for WhatsApp?', a: 'Visits from WhatsApp often show up as “direct” traffic. A UTM link tells you they came from your campaign.' },
      { q: 'Will the link still work normally?', a: 'Yes. Visitors see the same page.' },
      { q: 'Can I use it in a WhatsApp template button?', a: 'Yes. Add the full link as the website address of the button when you create the template.' },
    ],
    upsell: { title: 'See clicks without the extra work', body: 'BigBrosAI reports show delivered, read, replied and clicked for every campaign.', product: 'analytics' },
  },
  {
    slug: 'whatsapp-opt-in-generator',
    name: 'WhatsApp Opt-in Generator',
    short: 'Get clear consent wording for forms, counters, chats and calls.',
    icon: ShieldCheck,
    seo: {
      title: 'WhatsApp Opt-in Message Generator (Free Wording)',
      description: 'Create clear WhatsApp opt-in wording for website checkboxes, shop QR codes, chats and calls, plus welcome and STOP replies. Free to copy, no signup.',
    },
    intro: 'WhatsApp needs customers to agree before you message them. Get wording that names your business, says what you’ll send and explains how to stop.',
    how: ['Enter your business name.', 'Choose what you’ll send and how often.', 'Copy the wording for your website, counter, chat or call.'],
    faqs: [
      { q: 'Is opt-in required on WhatsApp?', a: 'Yes. Meta requires businesses to have a person’s permission before messaging them, and to state the business name clearly when asking.' },
      { q: 'Can I tick the box for customers?', a: 'Leave it empty. The customer should choose, and a box ticked in advance isn’t a clear yes.' },
      { q: 'Should updates and offers be separate?', a: 'It’s a good idea. Many people want order updates but not offers, so give each its own checkbox.' },
      { q: 'Is this legal advice?', a: 'No. It’s practical wording based on WhatsApp’s rules. Ask a lawyer if you handle sensitive data or need advice on privacy law.' },
    ],
    upsell: { title: 'Send only to people who said yes', body: 'Tag each opt-in in BigBrosAI and build broadcasts from those tags.', product: 'whatsapp-broadcast' },
  },
  {
    slug: 'cod-rto-calculator',
    name: 'COD Return Cost Calculator',
    short: 'See what returned cash on delivery orders cost you each month.',
    icon: PackageX,
    seo: {
      title: 'COD RTO Calculator: Cost of Returned Orders',
      description: 'Work out what returned cash on delivery (RTO) orders cost your store each month, and what you could save by confirming orders on WhatsApp. Free.',
    },
    intro: 'Find out what returned cash on delivery orders cost your store, and what confirming them on WhatsApp first could save.',
    how: ['Enter your monthly COD orders and how many come back.', 'Add your shipping and packing costs.', 'Choose how many returns you think you could prevent and see the saving.'],
    faqs: [
      { q: 'What is RTO in e-commerce?', a: 'RTO means return to origin: the courier couldn’t deliver the order and sent it back to you.' },
      { q: 'How do I find my return rate?', a: 'Divide returned COD orders by all COD orders shipped in the same month, then multiply by 100. Your courier dashboard usually shows both.' },
      { q: 'How many returns can WhatsApp confirmation prevent?', a: 'It depends on your products and customers. Start with a low guess, run it for a month and compare confirmed with unconfirmed orders.' },
      { q: 'What does the calculator leave out?', a: 'Damaged stock, refunds, staff time and money stuck in returned stock. Your real cost may be higher.' },
    ],
    upsell: { title: 'Confirm COD orders automatically', body: 'Connect Shopify or WooCommerce and BigBrosAI asks every COD customer to confirm on WhatsApp.', product: 'automation' },
  },
];

export const toolBySlug = Object.fromEntries(tools.map((t) => [t.slug, t])) as Record<string, Tool>;

export const countryCodes = [
  { code: '91', label: 'India (+91)' },
  { code: '971', label: 'UAE (+971)' },
  { code: '966', label: 'Saudi Arabia (+966)' },
  { code: '1', label: 'USA / Canada (+1)' },
  { code: '44', label: 'UK (+44)' },
  { code: '65', label: 'Singapore (+65)' },
  { code: '60', label: 'Malaysia (+60)' },
  { code: '62', label: 'Indonesia (+62)' },
  { code: '977', label: 'Nepal (+977)' },
  { code: '880', label: 'Bangladesh (+880)' },
  { code: '94', label: 'Sri Lanka (+94)' },
  { code: '61', label: 'Australia (+61)' },
];

/** wa.me link from a country code, local number and optional message. */
export function waLink(cc: string, number: string, message: string) {
  const digits = number.replace(/\D/g, '').replace(/^0+/, '');
  const full = digits.startsWith(cc) && digits.length > 10 ? digits : `${cc}${digits}`;
  return `https://wa.me/${full}${message.trim() ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/** Digits-only international number (no +), or '' if it can't be a valid number. */
export function normalizeNumber(raw: string, cc: string) {
  const hasPlus = raw.trim().startsWith('+');
  let d = raw.replace(/\D/g, '');
  if (!d) return '';
  if (hasPlus) return d.length >= 8 && d.length <= 15 ? d : '';
  if (d.startsWith('00')) d = d.slice(2);
  else if (cc === '91' && d.length === 12 && d.startsWith('91')) return /^91[6-9]/.test(d) ? d : '';
  else if (d.length > 10 && d.startsWith(cc)) {
    /* already has country code */
  } else {
    d = cc + d.replace(/^0+/, '');
  }
  if (cc === '91' && d.startsWith('91') && !/^91[6-9]\d{9}$/.test(d)) return '';
  return d.length >= 8 && d.length <= 15 ? d : '';
}

/** Standard `upi://pay` link, or '' when the UPI ID, name or amount isn't usable. */
export function upiLink({ vpa, name, amount, note }: { vpa: string; name: string; amount: string; note: string }) {
  const id = vpa.trim();
  if (!/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z][a-zA-Z0-9.-]{1,63}$/.test(id) || !name.trim()) return '';
  const params = [`pa=${id}`, `pn=${encodeURIComponent(name.trim())}`];
  if (amount.trim()) {
    const n = Number(amount);
    if (!Number.isFinite(n) || n < 0.01) return '';
    params.push(`am=${n.toFixed(2)}`);
  }
  params.push('cu=INR');
  if (note.trim()) params.push(`tn=${encodeURIComponent(note.trim())}`);
  return `upi://pay?${params.join('&')}`;
}

/** Adds UTM tags to a page address. Returns '' until the address, source, medium and campaign are filled in. */
export function utmLink({ url, source, medium, campaign, content }: { url: string; source: string; medium: string; campaign: string; content: string }) {
  const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, '-');
  if (!url.trim() || ![source, medium, campaign].every((s) => s.trim())) return '';
  try {
    const u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);
    if (!/^https?:$/.test(u.protocol) || !/\.[a-z0-9-]{2,}$/i.test(u.hostname)) return '';
    u.searchParams.set('utm_source', clean(source));
    u.searchParams.set('utm_medium', clean(medium));
    u.searchParams.set('utm_campaign', clean(campaign));
    if (content.trim()) u.searchParams.set('utm_content', clean(content));
    return u.toString();
  } catch {
    return '';
  }
}

/** Monthly cost of returned COD orders. `rate` and `cut` are percentages; `message` is the cost of one confirmation. */
export function codReturns({ orders, rate, ship, back, pack, cut, message }: { orders: number; rate: number; ship: number; back: number; pack: number; cut: number; message: number }) {
  const returned = orders * (rate / 100);
  const each = ship + back + pack;
  const loss = returned * each;
  const saved = loss * (cut / 100);
  const messages = orders * message;
  return { returned, each, loss, saved, messages, net: saved - messages };
}
