"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Mail, Webhook } from 'lucide-react';
import { BrandIcon, BrandTile, type BrandSlug } from '@/components/landing/brand-icon';
import { DashFrame, StatusDot, cardCls } from '@/components/landing/dash-ui';
import { useClock } from '@/components/landing/use-clock';
import { cn } from '@/lib/utils';

type Integration = { name: string; note: string; brand?: BrandSlug; icon?: React.ComponentType<{ className?: string }> };

export const integrationList: Integration[] = [
  { name: 'Shopify', note: 'Orders, carts & COD', brand: 'shopify' },
  { name: 'WooCommerce', note: 'Store events', brand: 'woocommerce' },
  { name: 'Google Sheets', note: 'Leads & contacts', brand: 'googlesheets' },
  { name: 'WhatsApp Pay', note: 'Collect in chat', brand: 'whatsapp' },
  { name: 'Meta Ads', note: 'Click-to-WhatsApp', brand: 'meta' },
  { name: 'Email', note: 'Follow-ups', icon: Mail },
  { name: 'Webhooks', note: 'Real-time events', icon: Webhook },
  { name: 'REST API', note: 'Send from code', icon: Code2 },
];

export function IntegrationGlyph({ it, className, color, tile }: { it: Integration; className?: string; color?: string; tile?: number }) {
  if (it.brand) return tile ? <BrandTile slug={it.brand} size={tile} /> : <BrandIcon slug={it.brand} className={className} color={color} />;
  const Icon = it.icon!;
  return <Icon className={cn(className, 'text-[#0B2E23]')} />;
}

/* Illustrative event stream; `src` indexes integrationList. */
const events = [
  { src: 0, text: 'Order #1042 placed → confirmation sent' },
  { src: 4, text: 'Ad click → chat assigned to Sales' },
  { src: 1, text: 'Cart abandoned → reminder in 30 min' },
  { src: 3, text: '₹2,450 received for order #1043' },
  { src: 2, text: 'New lead row added to “Leads”' },
  { src: 5, text: 'Invoice emailed after payment' },
  { src: 6, text: 'order.delivered sent to your endpoint' },
  { src: 7, text: 'POST /messages · template sent' },
];

const EVENT = 2200;
const LAND = 650;

/**
 * The dashboard's Apps page. Each event lights up its app, then the app's logo flies
 * across to the activity list (one shared `layoutId`, so framer draws the path).
 */
export function IntegrationHub() {
  const { ref, t, loop } = useClock(EVENT * events.length, EVENT * 3 + LAND + 100);
  const local = t % EVENT;
  const k = loop * events.length + Math.floor(t / EVENT) + 5; // global event counter (pre-filled feed)
  const cur = events[k % events.length];
  const landed = local >= LAND;
  const feed = Array.from({ length: 5 }, (_, i) => k - i - (landed ? 0 : 1));

  return (
    <DashFrame
      ref={ref}
      active="apps"
      label="Apps in the BigBrosAI dashboard: connected stores, sheets and ads feed events into one activity list"
      title="Apps"
      sub="Connect the tools you already use"
      right={<span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-1 text-[11.5px] font-semibold text-brand-800">{integrationList.length} connected</span>}
      className="grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:p-5"
    >
      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {integrationList.map((it, i) => {
          const on = i === cur.src;
          return (
            <li
              key={it.name}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-white p-3 transition-[border-color,box-shadow,transform] duration-300 sm:min-h-[11.5rem] sm:p-3.5',
                on ? 'border-brand-600 shadow-[0_0_0_4px_rgba(190,242,100,0.45)] sm:-translate-y-0.5' : 'border-dash-200 shadow-card'
              )}
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-dash-100 bg-white">
                <IntegrationGlyph it={it} className="h-5 w-5" tile={38} />
                {on && !landed && (
                  <motion.span layoutId={`event-${k}`} className="absolute inset-0 z-30 flex items-center justify-center rounded-xl bg-white shadow-lift">
                    <IntegrationGlyph it={it} className="h-5 w-5" tile={38} />
                  </motion.span>
                )}
              </span>
              <span className="mt-2.5 block truncate text-[13.5px] font-semibold">{it.name}</span>
              <span className="line-clamp-2 text-[12px] leading-snug text-dash-500 max-sm:line-clamp-1">{it.note}</span>
              <span className="mt-auto pt-2.5 max-sm:hidden">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-0.5 text-[11.5px] font-semibold text-brand-800 ring-1 ring-inset ring-brand-100">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600" /> Connected
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      <div className={cn(cardCls, 'p-4')}>
        <div className="mb-2 flex items-center justify-between">
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-bold">Activity</span>
            <span className="block text-[12px] text-dash-500">What your apps just did</span>
          </span>
          <StatusDot color="#16a34a" pulse>Live</StatusDot>
        </div>
        <ul className="h-[18.25rem]">
          <AnimatePresence initial={false} mode="popLayout">
            {feed.map((n, i) => {
              const e = events[n % events.length];
              const it = integrationList[e.src];
              const fresh = i === 0 && landed;
              return (
                <motion.li
                  key={n}
                  layout="position"
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ type: 'spring', stiffness: 320, damping: 34 }}
                  className={cn('mb-1 flex h-[3.4rem] items-center gap-3 rounded-xl px-2.5 transition-colors duration-700', fresh && 'bg-brand-50')}
                >
                  <motion.span layoutId={`event-${n}`} transition={{ type: 'spring', stiffness: 170, damping: 24 }} className="relative z-30 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-dash-100 bg-white">
                    <IntegrationGlyph it={it} className="h-4 w-4" tile={34} />
                  </motion.span>
                  <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.22, duration: 0.3 }} className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-[13px] font-semibold">{e.text}</span>
                    <span className="mt-0.5 block text-[11.5px] text-dash-500">{it.name}</span>
                  </motion.span>
                  <span className="shrink-0 text-[11px] tabular-nums text-dash-500">{i === 0 ? 'now' : `${i * 2}s ago`}</span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </DashFrame>
  );
}
