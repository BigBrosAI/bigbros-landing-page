"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { Check, FileText, Loader2, Send } from 'lucide-react';
import { BrandTile } from '@/components/landing/brand-icon';
import { Figure, StatusDot, inr, outlineBtn, primaryBtn } from '@/components/landing/dash-ui';
import { ChatRow } from '@/components/landing/live-chat-ui';
import { progress, useClock } from '@/components/landing/use-clock';
import { cn } from '@/lib/utils';

/** Small dashboard scenes for the three "How it works" steps. Demo data only. */

const card = 'rounded-2xl border border-dash-200 bg-white text-dash-900 shadow-card';
const frame = 'mx-auto h-[13.5rem] max-w-[27rem] text-left';

export function ConnectDemo() {
  const { ref, t } = useClock(8000, 7500);
  const steps = [
    { label: 'Meta business account linked', at: 1400 },
    { label: 'Number verified', at: 2900 },
    { label: 'Ready to send', at: 4400 },
  ];
  const done = t >= 4400;
  return (
    <div ref={ref} role="img" aria-label="Connecting a WhatsApp number: Meta account linked, number verified, ready to send" className={frame}>
      <div className={cn(card, 'p-4')}>
        <div className="flex items-center gap-3">
          <BrandTile slug="whatsapp" size={40} />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block text-[14px] font-semibold">Hearth &amp; Loom</span>
            <span className="block text-[12px] tabular-nums text-dash-500">+91 98765 43210</span>
          </span>
          <StatusDot color={done ? '#16a34a' : '#0284c7'} pulse={!done}>{done ? 'Connected' : 'Connecting'}</StatusDot>
        </div>
        <ul className="mt-3 border-t border-dash-100 pt-1.5">
          {steps.map((s, i) => {
            const ok = t >= s.at;
            const busy = !ok && t >= (steps[i - 1]?.at ?? 0);
            return (
              <li key={s.label} className="flex h-10 items-center gap-3">
                <span className={cn('flex h-5 w-5 items-center justify-center rounded-full transition-colors duration-300', ok ? 'bg-brand-700 text-white' : busy ? 'text-brand-700' : 'border border-dash-200')}>
                  {ok ? <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 22 }}><Check className="h-3 w-3" strokeWidth={3.5} /></motion.span> : busy && <Loader2 className="h-4 w-4 animate-spin" />}
                </span>
                <span className={cn('text-[13px] transition-colors duration-300', ok ? 'font-medium' : 'text-dash-500')}>{s.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function TemplatesDemo() {
  const { ref, t } = useClock(8000, 7500);
  const rows = [
    { name: 'order_shipped', kind: 'Utility', at: 1500 },
    { name: 'diwali_offer', kind: 'Marketing', at: 3000 },
    { name: 'login_code', kind: 'Authentication', at: 4500 },
  ];
  const n = rows.filter((r) => t >= r.at).length;
  return (
    <div ref={ref} role="img" aria-label="Message templates going from in review to approved" className={frame}>
      <div className={cn(card, 'overflow-hidden')}>
        <div className="flex items-center justify-between border-b border-dash-200 px-4 py-3">
          <span className="font-display text-[14px] font-bold">Templates</span>
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11.5px] font-semibold tabular-nums text-brand-800 ring-1 ring-inset ring-brand-100">{n} approved</span>
        </div>
        <ul>
          {rows.map((r) => {
            const ok = t >= r.at;
            return (
              <li key={r.name} className={cn('flex h-[3.3rem] items-center gap-3 border-b border-dash-100 px-4 transition-colors duration-500 last:border-0', ok && t < r.at + 1200 && 'bg-brand-50')}>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100"><FileText className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[13px] font-semibold">{r.name}</span>
                  <span className="block text-[11.5px] text-dash-500">{r.kind}</span>
                </span>
                <StatusDot color={ok ? '#16a34a' : '#b45309'} pulse={!ok}>{ok ? 'Approved' : 'In review'}</StatusDot>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function LaunchDemo() {
  const { ref, t } = useClock(9000, 8500);
  const sent = t >= 1200;
  const k = progress(t, 1300, 4800);
  const chats = [
    { name: 'Meera N.', text: 'Is this still on offer?', tint: 5, at: 3000, ai: 4200 },
    { name: 'Rahul K.', text: 'Where is my order?', tint: 4, at: 5000, ai: 6200 },
  ].filter((c) => t >= c.at).reverse();
  return (
    <div ref={ref} role="img" aria-label="A first broadcast goes out and replies arrive in the shared inbox" className={frame}>
      <div className="grid h-full grid-rows-[auto_1fr] gap-2.5">
        <div className="grid grid-cols-[1fr_1fr_auto] items-stretch gap-2.5">
          <Figure label="Delivered" value={inr(1240 * 0.97 * k)} share={0.97 * k} />
          <Figure label="Read" value={inr(1240 * 0.78 * k)} share={0.78 * k} color="#7c3aed" />
          <motion.span animate={{ scale: t >= 1000 && t < 1300 ? 0.94 : 1 }} className={cn(sent ? outlineBtn : primaryBtn, 'self-center transition-colors')}>{sent ? <><Check className="h-3.5 w-3.5" /> Sent</> : <><Send className="h-3.5 w-3.5" /> Send</>}</motion.span>
        </div>
        <div className={cn(card, 'relative overflow-hidden p-1.5')}>
          {!chats.length && <p className="absolute inset-0 flex items-center justify-center text-[12.5px] text-dash-500">Replies show up here</p>}
          <AnimatePresence initial={false} mode="popLayout">
            {chats.map((c) => (
              <motion.div key={c.name} layout="position" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ type: 'spring', stiffness: 340, damping: 30 }}>
                <ChatRow compact name={c.name} tint={c.tint} time="now" text={t >= c.ai ? 'AI replied' : c.text} unread={t >= c.ai ? 0 : 1} selected={t < c.ai} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
