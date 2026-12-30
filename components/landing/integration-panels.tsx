import { ArrowUpRight, CheckCheck, ShoppingBag } from 'lucide-react';
import { Container, SmartLink } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { BrandIcon, BrandTile } from '@/components/landing/brand-icon';
import { ApiVisual } from '@/components/landing/product-visuals';
import { integrations, type IntegrationEntry } from '@/lib/catalog';
import { cn } from '@/lib/utils';

const pick = (...names: string[]) => names.map((n) => integrations.find((i) => i.name === n)).filter((i): i is IntegrationEntry => !!i);

function Rows({ items, dark, className }: { items: IntegrationEntry[]; dark?: boolean; className?: string }) {
  const line = dark ? 'border-white/15' : 'border-black/10';
  return (
    <ul className={cn('border-t', line, className)}>
      {items.map((it) => (
        <li key={it.name} className={cn('border-b', line)}>
          <SmartLink href={it.href ?? '/integrations'} className="group flex items-center gap-4 py-4">
            {it.brand ? (
              <BrandTile slug={it.brand} size={44} />
            ) : it.icon ? (
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-300 text-forest">
                <it.icon className="h-5 w-5" />
              </span>
            ) : null}
            <span className="min-w-0 flex-1">
              <h3 className={cn('text-[17px] font-bold tracking-tight', dark && 'text-white')}>{it.name}</h3>
              <span className={cn('mt-0.5 block text-[14.5px] leading-snug', dark ? 'text-white/80' : 'text-ink-600')}>{it.body}</span>
            </span>
            <ArrowUpRight className={cn('h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5', dark ? 'text-lime-300' : 'text-brand-700')} />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

const h2 = 'text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.6rem]';
const sent = 'relative w-full max-w-[18rem] rounded-2xl rounded-br-md bg-[#D9FDD3] px-3.5 py-2.5 text-[14px] leading-snug text-[#111B21] shadow-card';

/** A store order becoming a WhatsApp message. Example data. */
function OrderVisual() {
  return (
    <div aria-hidden className="mx-auto w-full max-w-md">
      <div className="rounded-2xl bg-white p-4 shadow-lift">
        <div className="flex items-center gap-3">
          <BrandTile slug="shopify" size={40} />
          <p className="leading-tight">
            <span className="block text-[15px] font-bold">New order #1042</span>
            <span className="mt-0.5 block text-[13px] text-ink-600">Your store</span>
          </p>
          <span className="ml-auto font-display text-lg font-bold">₹1,299</span>
        </div>
        <p className="mt-3 flex items-center gap-2.5 rounded-xl bg-muted px-3 py-2.5 text-[13.5px]">
          <ShoppingBag className="h-4 w-4 text-brand-700" /> Linen kurta × 1
          <span className="ml-auto font-semibold text-ink-600">Cash on delivery</span>
        </p>
      </div>
      <span className="mx-auto block h-8 w-0.5 bg-brand-400" />
      <div className="rounded-2xl bg-[#EFE7DE] p-4 shadow-lift">
        <p className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-[#111B21]">
          <BrandIcon slug="whatsapp" className="h-4 w-4" /> Sent to the customer
        </p>
        <div className="flex flex-col items-end gap-2">
          <p className={sent}>
            Hi Rahul, please confirm your cash on delivery order #1042 for ₹1,299.
            <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-black/55">
              10:24 <CheckCheck className="h-3.5 w-3.5 text-[#0284c7]" />
            </span>
          </p>
          <p className="flex w-full max-w-[18rem] gap-2 text-center text-[13.5px] font-semibold text-[#026E9E]">
            <span className="flex-1 rounded-xl bg-white py-2 shadow-card">Confirm</span>
            <span className="flex-1 rounded-xl bg-white py-2 shadow-card">Cancel</span>
          </p>
        </div>
      </div>
    </div>
  );
}

function PaymentVisual() {
  return (
    <div aria-hidden className="rounded-2xl bg-white p-4 shadow-card">
      <p className="text-[13px] text-ink-600">Payment request</p>
      <p className="mt-1 flex items-baseline justify-between gap-3">
        <span className="font-display text-2xl font-bold">₹1,299.00</span>
        <span className="flex items-center gap-1 text-[13px] font-semibold text-brand-700">
          <CheckCheck className="h-4 w-4" /> Paid by UPI
        </span>
      </p>
    </div>
  );
}

function SheetVisual() {
  const rows = [
    ['Name', 'Interested in', 'Source'],
    ['Kavya R.', 'Kurtas', 'Instagram ad'],
    ['Sana M.', 'Delivery', 'Website'],
  ];
  return (
    <div aria-hidden className="overflow-hidden rounded-2xl bg-white text-[13px] shadow-card">
      {rows.map((r, i) => (
        <p key={r[0]} className={cn('grid grid-cols-3 divide-x divide-border', i ? 'border-t border-border' : 'bg-muted font-semibold')}>
          {r.map((c) => (
            <span key={c} className="truncate px-3 py-2">{c}</span>
          ))}
        </p>
      ))}
    </div>
  );
}

export function IntegrationPanels() {
  return (
    <Container className="space-y-5 sm:space-y-8">
      <Reveal className="mint-panel overflow-hidden rounded-[2rem]">
        <div className="grid gap-10 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-14">
          <div>
            <h2 className={h2}>Your store, updating customers on WhatsApp</h2>
            <Rows items={pick('Shopify', 'WooCommerce')} className="mt-7" />
          </div>
          <OrderVisual />
        </div>
      </Reveal>

      <div className="grid gap-5 sm:gap-8 lg:grid-cols-2">
        <Reveal className="flex flex-col rounded-[2rem] bg-amber-100 p-6 sm:p-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Get paid in the chat</h2>
          <div className="my-7 flex min-h-[8rem] flex-col justify-center">
            <PaymentVisual />
          </div>
          <Rows items={pick('WhatsApp Pay', 'Razorpay')} className="mt-auto" />
        </Reveal>
        <Reveal delay={0.06} className="flex flex-col rounded-[2rem] bg-lime-200/60 p-6 sm:p-10">
          <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">Bring in leads and keep track of them</h2>
          <div className="my-7 flex min-h-[8rem] flex-col justify-center">
            <SheetVisual />
          </div>
          <Rows items={pick('Meta Ads', 'Google Sheets')} className="mt-auto" />
        </Reveal>
      </div>

      <Reveal className="overflow-hidden rounded-[2rem] bg-forest">
        <div className="grid gap-10 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14 lg:px-14">
          <div>
            <h2 className={cn(h2, 'text-white')}>Build your own</h2>
            <Rows items={pick('REST API', 'Webhooks')} dark className="mt-7" />
          </div>
          <div className="min-w-0">
            <ApiVisual />
          </div>
        </div>
      </Reveal>
    </Container>
  );
}
