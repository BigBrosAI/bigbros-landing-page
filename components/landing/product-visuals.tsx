"use client";

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCheck, Clock3, Eye, GitBranch, Mail, MessageCircle, MousePointerClick, Plus, Repeat, Send, ShoppingCart, Trophy, Zap } from 'lucide-react';
import { BrandIcon } from '@/components/landing/brand-icon';
import { AreaChart, DashFrame, DemoCursor, Figure, StatusDot, ToastStack, cardCls, inr, outlineBtn, primaryBtn, type Way } from '@/components/landing/dash-ui';
import { ChatBubble, ChatRow } from '@/components/landing/live-chat-ui';
import { progress, useClock } from '@/components/landing/use-clock';
import { cn } from '@/lib/utils';

/*
 * One demo per product page, each a screen of the product dashboard built from dash-ui.
 * Demo data only. Every list and panel has a fixed height, so the page never jumps.
 */

const panel = cn(cardCls, 'rounded-2xl');
const enter = {
  initial: { opacity: 0, y: -10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, transition: { duration: 0.12 } },
  transition: { type: 'spring', stiffness: 340, damping: 32 },
} as const;

function PanelTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <p className="flex items-center justify-between gap-2">
      <span className="font-display text-[14px] font-bold">{children}</span>
      {right}
    </p>
  );
}

function Caret() {
  return <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-brand-600" />;
}

/* ---------- API: send a request, watch the webhooks and the message arrive ---------- */

const REQUEST = `POST /v1/messages
Authorization: Bearer $BBAI_KEY

{
  "to": "+919876543210",
  "template": "order_shipped",
  "params": ["Rahul", "#1042"]
}`;
const apiWay: Way[] = [
  { at: 0, on: 'code' },
  { at: 2900, on: 'send', click: true },
  { at: 4400, on: 'events' },
];

export function ApiVisual() {
  const { ref, t, reduce } = useClock(10500, 10000, 40);
  const typed = REQUEST.slice(0, Math.floor(progress(t, 300, 2700) * REQUEST.length));
  const sent = t >= 3600;
  const events = [
    { at: 4500, name: 'message.sent', color: '#0284c7' },
    { at: 5300, name: 'message.delivered', color: '#16a34a' },
    { at: 6600, name: 'message.read', color: '#7c3aed' },
  ].filter((e) => t >= e.at);
  return (
    <DashFrame
      ref={ref}
      active="settings"
      label="The BigBrosAI API: a template message is sent with one request, and webhooks report sent, delivered and read"
      title="Send a template"
      sub="REST API · v1"
      right={
        <span data-cur="send" className={cn(primaryBtn, 'transition-opacity', t < 2700 && 'opacity-50')}>
          <Send className="h-3.5 w-3.5" /> Send
        </span>
      }
      overlay={!reduce && <DemoCursor way={apiWay} t={t} />}
    >
      <div className="overflow-hidden rounded-2xl bg-dash-900">
        <pre data-cur="code" className="h-[12.25rem] whitespace-pre-wrap break-all px-4 py-3.5 font-mono text-[12px] leading-[1.6] text-brand-100">
          {typed}
          {t < 2800 && <Caret />}
        </pre>
        <div className="flex h-11 items-center gap-2.5 border-t border-white/10 px-4 font-mono text-[12px]">
          {sent ? (
            <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex min-w-0 items-center gap-2.5 text-white/80">
              <span className="rounded-full bg-lime-300 px-2 py-0.5 text-[11px] font-semibold text-forest">200 OK</span>
              <span className="truncate">{'{ "status": "accepted" }'}</span>
            </motion.span>
          ) : (
            <span className="text-white/50">Waiting for a request</span>
          )}
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div data-cur="events" className={cn(panel, 'p-4')}>
          <PanelTitle right={<StatusDot color="#16a34a" pulse>Listening</StatusDot>}>Webhooks</PanelTitle>
          <ul className="mt-2 h-[6.75rem]">
            <AnimatePresence initial={false}>
              {events.map((e, i) => (
                <motion.li key={e.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="flex h-9 items-center gap-2 border-t border-dash-100 first:border-0">
                  <span className="h-2 w-2 rounded-full" style={{ background: e.color }} />
                  <span className="font-mono text-[12px]">{e.name}</span>
                  <span className="ml-auto text-[11px] tabular-nums text-dash-500">10:24:0{i * 2 + 1}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
        <div className="flex h-[10.1rem] flex-col justify-end overflow-hidden rounded-2xl border border-dash-200 bg-[#eaf1ec] px-4 pb-1">
          {t >= 5300 ? (
            <ChatBubble compact me time="10:24" tick={t >= 6600 ? 'read' : 'delivered'} sentBy="API">
              Hi Rahul, your order #1042 has shipped 🚚 Track it here.
            </ChatBubble>
          ) : (
            <span className="m-auto text-[12px] text-dash-500">The customer’s chat</span>
          )}
        </div>
      </div>
    </DashFrame>
  );
}

/* ---------- Ads: an ad is tapped and becomes a chat ---------- */

const adWay: Way[] = [
  { at: 0, on: 'chart' },
  { at: 1800, on: 'cta', click: true },
  { at: 3200, on: 'lead' },
];

export function AdsVisual() {
  const { ref, t, reduce } = useClock(10000, 9500);
  const opened = t >= 3000;
  const tagged = t >= 5600;
  const p = progress(t, 200, 1500);
  const chats = 186 * p + (opened ? 1 : 0);
  return (
    <DashFrame
      ref={ref}
      active="ads"
      label="Ads in the BigBrosAI dashboard: a tap on an Instagram ad opens a WhatsApp chat, which is tagged and assigned to sales"
      title="Ads"
      sub="Facebook and Instagram"
      right={<StatusDot color="#16a34a">Connected</StatusDot>}
      overlay={
        <>
          <ToastStack top t={t} items={[{ at: 5700, text: 'Lead assigned to Sales' }]} />
          {!reduce && <DemoCursor way={adWay} t={t} />}
        </>
      }
    >
      <div className={cn(panel, 'overflow-hidden')}>
        <div className="grid grid-cols-2 gap-px border-b border-dash-200 bg-dash-200 sm:grid-cols-4">
          {[
            { label: 'Chats', value: inr(chats), change: 'Up 18%' },
            { label: 'Cost per chat', value: `₹${(42.5 * p).toFixed(2)}`, change: 'Down 9%' },
            { label: 'Link clicks', value: inr(1240 * p + (t >= 2500 ? 1 : 0)), change: 'Up 12%' },
            { label: 'CTR', value: `${(3.2 * p).toFixed(1)}%`, change: 'Up 6%' },
          ].map((m, i) => (
            <div key={m.label} className="relative bg-white p-3">
              {!i && <span className="absolute inset-x-0 top-0 h-1 bg-brand-700" />}
              <span className="block truncate text-[12px] font-medium text-dash-600">{m.label}</span>
              <span className="block text-[18px] font-bold tabular-nums tracking-tight">{m.value}</span>
              <span className="block text-[11.5px] text-brand-700">{m.change}</span>
            </div>
          ))}
        </div>
        <div data-cur="chart" className="p-4 pb-3">
          <p className="mb-2 text-[13px] font-semibold">WhatsApp chats by day</p>
          <AreaChart id="ads" className="h-16 sm:h-20" p={p} labels={['Mon', 'Wed', 'Fri', 'Sun']} series={[{ color: '#15803d', v: [14, 21, 18, 27, 31, 34, 41] }]} />
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
        <div className={cn(panel, 'overflow-hidden')}>
          <p className="flex items-center gap-2 px-3 py-2 text-[12px] font-semibold">
            <BrandIcon slug="instagram" className="h-3.5 w-3.5" /> Festive edit
            <span className="ml-auto font-normal text-dash-500">Sponsored</span>
          </p>
          <div className="relative h-[5.5rem]">
            <Image src="/demo/diwali-offer.svg" alt="" fill unoptimized className="object-cover" />
          </div>
          <motion.span data-cur="cta" animate={{ scale: t >= 2440 && t < 2700 ? 0.95 : 1 }} className="m-2 flex h-9 items-center justify-center gap-1.5 rounded-full bg-[#1DAA61] text-[12px] font-semibold text-white">
            <BrandIcon slug="whatsapp" color="#fff" className="h-3.5 w-3.5" /> Chat on WhatsApp
          </motion.span>
        </div>
        <div className={cn(panel, 'overflow-hidden')}>
          <div className="px-4 pt-3">
            <PanelTitle>Chats from this ad</PanelTitle>
          </div>
          <div data-cur="lead" className="relative h-[10.75rem] p-2">
            <AnimatePresence initial={false}>
              {opened && (
                <motion.div key="new" initial={{ height: 0, opacity: 0 }} animate={{ height: 58, opacity: 1 }} exit={{ height: 0, opacity: 0, transition: { duration: 0 } }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="overflow-hidden rounded-xl">
                  <ChatRow compact name="Kavya R." tint={2} time="now" text={t >= 4300 ? 'Looking for kurtas' : 'Hi! I saw the festive edit ad'} unread={tagged ? 0 : t >= 4300 ? 2 : 1} owner={tagged ? 'Assigned' : undefined} selected />
                </motion.div>
              )}
            </AnimatePresence>
            <ChatRow compact name="Sana M." tint={1} time="10:19" text="Do you ship to Pune?" owner="Assigned" />
            <div className="absolute inset-x-0 bottom-0 flex h-9 items-center gap-1.5 bg-white px-4">
              {['Festive ad', 'Kurtas', 'Hot lead'].map((x, i) =>
                t >= 5000 + i * 300 ? (
                  <motion.span key={x} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 480, damping: 24 }} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11.5px] font-medium text-brand-800 ring-1 ring-inset ring-brand-100">
                    {x}
                  </motion.span>
                ) : null
              )}
            </div>
          </div>
        </div>
      </div>
    </DashFrame>
  );
}

/* ---------- Forms: the customer fills it in, the answer lands in the table ---------- */

export function FormsVisual() {
  const { ref, t } = useClock(10000, 9500, 40);
  const type = (text: string, a: number, b: number) => text.slice(0, Math.floor(progress(t, a, b) * text.length));
  const name = type('Ayesha Patel', 900, 1900);
  const email = type('ayesha@mail.com', 2300, 3400);
  const picked = t >= 4000;
  const done = t >= 5200;
  const rows = [
    ...(t >= 5600 ? [{ name: 'Ayesha Patel', email: 'ayesha@mail.com', want: 'Kurtas', tint: 0, fresh: true }] : []),
    { name: 'Rahul Kumar', email: 'rahul@mail.com', want: 'Home', tint: 4 },
    { name: 'Meera Nair', email: 'meera@mail.com', want: 'Sarees', tint: 5 },
    { name: 'Imran Shaikh', email: 'imran@mail.com', want: 'Kurtas', tint: 2 },
  ].slice(0, 4);
  return (
    <DashFrame
      ref={ref}
      active="flows"
      label="WhatsApp Forms in the BigBrosAI dashboard: a customer fills in a form in the chat and the answer appears in the responses table"
      title="Early access"
      sub="WhatsApp form"
      right={<StatusDot color="#16a34a">Live</StatusDot>}
      className="grid gap-3 sm:grid-cols-[1fr_1.15fr]"
      overlay={<ToastStack top t={t} items={[{ at: 6300, text: 'Saved to contacts and Google Sheets' }]} />}
    >
      {/* what the customer sees */}
      <div className="relative h-[20.5rem] overflow-hidden rounded-2xl border border-dash-200 bg-[#eaf1ec] px-4 pt-3 sm:h-[25rem]">
        <ChatBubble still compact time="10:24">Get early access to our festive sale 🎉</ChatBubble>
        {done && <ChatBubble compact me time="10:25" tick={t >= 6400 ? 'read' : 'delivered'}>Form submitted</ChatBubble>}
        <motion.div initial={false} animate={{ y: t >= 400 && !done ? '0%' : '105%' }} transition={{ type: 'spring', stiffness: 240, damping: 30 }} className="absolute inset-x-0 bottom-0 space-y-3 rounded-t-3xl border-t border-dash-200 bg-white p-4 shadow-lift">
          <p className="font-display text-[14px] font-bold">Join the list</p>
          <Field label="Name" value={name} active={t >= 800 && t < 2100} />
          <Field label="Email" value={email} active={t >= 2200 && t < 3600} />
          <div className="flex flex-wrap gap-1.5">
            {['Kurtas', 'Sarees', 'Home'].map((c, i) => (
              <span key={c} className={cn('rounded-full border px-2.5 py-1 text-[12px] font-semibold transition-colors duration-200', picked && !i ? 'border-brand-200 bg-brand-50 text-brand-800' : 'border-dash-200 text-dash-600')}>
                {c}
              </span>
            ))}
          </div>
          <motion.span animate={{ scale: t >= 4850 && t < 5100 ? 0.96 : 1 }} className={cn(primaryBtn, 'justify-center transition-opacity', !picked && 'opacity-50')}>Submit</motion.span>
        </motion.div>
      </div>

      {/* what the team sees */}
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <Figure label="Opened" value={inr(412)} caption="From 1 campaign" />
          <Figure label="Submitted" value={inr(t >= 5600 ? 287 : 286)} caption="69% finished" share={0.69} />
        </div>
        <div className={cn(panel, 'flex-1 p-4 pb-2')}>
          <PanelTitle right={<BrandIcon slug="googlesheets" className="h-4 w-4" />}>Responses</PanelTitle>
          <ul className="mt-1.5 h-[13.25rem] overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              {rows.map((r) => (
                <motion.li key={r.name} layout="position" {...enter} className={cn('flex h-[3.2rem] items-center gap-3 rounded-xl px-2', 'fresh' in r && 'bg-brand-50')}>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-[13px] font-semibold">{r.name}</span>
                    <span className="block truncate text-[11.5px] text-dash-500">{r.email}</span>
                  </span>
                  <span className="rounded-full bg-dash-100 px-2.5 py-0.5 text-[11.5px] font-medium text-dash-700">{r.want}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </DashFrame>
  );
}

function Field({ label, value, active }: { label: string; value: string; active: boolean }) {
  return (
    <div>
      <p className="mb-1 text-[11.5px] font-medium text-dash-600">{label}</p>
      <div className={cn('h-9 rounded-xl border px-3 text-[12.5px] leading-[2.1rem] transition-shadow', active ? 'border-brand-500 ring-4 ring-brand-500/15' : 'border-dash-200')}>
        {value}
        {active && <Caret />}
      </div>
    </div>
  );
}

/* ---------- Email: the free quota and the list of sends ---------- */

const mails = [
  { at: 0, to: 'vikram@mail.com', subject: 'Welcome to Hearth & Loom' },
  { at: 0, to: 'ananya@mail.com', subject: 'Your return is approved' },
  { at: 900, to: 'rahul@mail.com', subject: 'Your invoice INV-1042' },
  { at: 2500, to: 'sana@mail.com', subject: 'Verify your email' },
  { at: 4100, to: 'imran@mail.com', subject: 'Payment received' },
  { at: 5700, to: 'neha@mail.com', subject: 'Your booking is confirmed' },
];

export function EmailVisual() {
  const { ref, t } = useClock(10500, 10000);
  const shown = mails.filter((m) => t >= m.at);
  const used = 210 + shown.length;
  const list = shown.slice(-5).reverse();
  return (
    <DashFrame
      ref={ref}
      active="email"
      label="Email in the BigBrosAI dashboard: messages go out from your own domain and show as delivered, opened and clicked"
      title="Emails"
      sub="mail.yourbrand.com"
      right={
        <span className="flex gap-1.5">
          {['DKIM', 'SPF', 'DMARC'].map((k) => (
            <span key={k} className="flex items-center gap-1 rounded-full bg-brand-50 px-2 py-1 text-[11px] font-semibold text-brand-800 ring-1 ring-inset ring-brand-100 max-[420px]:[&:not(:first-child)]:hidden">
              <CheckCheck className="h-3 w-3" /> {k}
            </span>
          ))}
        </span>
      }
    >
      <div className="flex items-center justify-between gap-4 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2.5">
        <span className="flex items-center gap-2.5 leading-tight">
          <Zap className="h-4 w-4 shrink-0 text-brand-600" />
          <span>
            <span className="block text-[12.5px] font-semibold tabular-nums text-brand-700">{300 - used} free emails left today</span>
            <span className="block text-[11.5px] tabular-nums text-dash-600">{used} of 300 used</span>
          </span>
        </span>
        <span className="h-1.5 w-24 shrink-0 overflow-hidden rounded-full bg-dash-200">
          <span className="block h-full origin-left rounded-full bg-brand-500 transition-transform duration-500" style={{ transform: `scaleX(${used / 300})` }} />
        </span>
      </div>
      <div className={cn(panel, 'mt-3 overflow-hidden')}>
        <div className="flex items-center justify-between border-b border-dash-200 px-4 py-2.5">
          <span className="flex rounded-full bg-dash-100 p-1 text-[12px] font-semibold text-dash-600">
            {['All', 'Delivered', 'Bounced'].map((x, i) => (
              <span key={x} className={cn('rounded-full px-3 py-0.5', !i && 'bg-white text-brand-800 shadow-card')}>{x}</span>
            ))}
          </span>
          <span className="text-[12px] text-dash-500 max-sm:hidden">Newest first</span>
        </div>
        <ul className="h-[18rem] overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((m) => {
              const age = m.at ? t - m.at : Infinity;
              return (
                <motion.li key={m.to} layout="position" {...enter} className="flex h-[3.6rem] items-center gap-3 border-b border-dash-100 px-4 last:border-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 max-sm:hidden"><Mail className="h-4 w-4" /></span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block truncate text-[13px] font-semibold">{m.subject}</span>
                    <span className="block truncate text-[11.5px] text-dash-500">{m.to}</span>
                  </span>
                  <span className="flex gap-1 max-[420px]:hidden">
                    {[{ on: age > 2200, icon: Eye }, { on: age > 3400, icon: MousePointerClick }].map((x, j) => (
                      <span key={j} className={cn('rounded-md p-1 transition-colors duration-300', x.on ? 'bg-brand-50 text-brand-700' : 'text-dash-300')}><x.icon className="h-3.5 w-3.5" /></span>
                    ))}
                  </span>
                  <span className="w-[4.9rem] shrink-0">
                    <StatusDot color={age > 900 ? '#16a34a' : '#0284c7'} pulse={age <= 900}>{age > 900 ? 'Delivered' : 'Queued'}</StatusDot>
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </DashFrame>
  );
}

/* ---------- Journey: contacts move through a sequence on the flow canvas ---------- */

const journey = [
  { icon: ShoppingCart, title: 'Cart abandoned', detail: 'Shopify event', count: 128, color: '#15803d' },
  { icon: Clock3, title: 'Wait 30 minutes', detail: 'Delay', count: 128, color: '#ea580c' },
  { icon: MessageCircle, title: 'Send cart_reminder', detail: 'WhatsApp template', count: 128, color: '#15803d' },
  { icon: GitBranch, title: 'Bought within 1 day?', detail: 'Condition', count: 128, color: '#7c3aed' },
  { icon: Mail, title: 'Send a 10% code', detail: 'Email', count: 39, color: '#0284c7' },
];
const ROW = 84;
const STEP = 1500;

export function JourneyVisual() {
  const { ref, t } = useClock(10500, 10200);
  const at = Math.min(journey.length - 1, Math.floor(Math.max(0, t - 300) / STEP));
  const finished = t >= 300 + STEP * (journey.length - 1) + 700;
  return (
    <DashFrame
      ref={ref}
      active="flows"
      label="A journey in the BigBrosAI dashboard: a contact moves from an abandoned cart through a wait, a WhatsApp reminder, a condition and an email"
      title="Abandoned cart"
      sub="All changes saved"
      right={<StatusDot color="#16a34a">Live</StatusDot>}
      className="!p-0"
      overlay={<ToastStack top t={t} lasts={2600} items={[{ at: 7400, text: '89 carts recovered this week' }]} />}
    >
      <div className="relative px-4 py-4 sm:px-10" style={{ height: ROW * journey.length + 16, backgroundImage: 'radial-gradient(#c5d0c9 1.1px, transparent 1.1px)', backgroundSize: '20px 20px' }}>
        <div className="relative mx-auto max-w-[23rem]">
          {/* one line down the middle of the nodes, filled as far as the contact has come */}
          <span className="absolute left-1/2 top-8 w-0.5 -translate-x-1/2 bg-dash-300" style={{ height: ROW * (journey.length - 1) }} />
          <motion.span className="absolute left-1/2 top-8 w-0.5 origin-top -translate-x-1/2 bg-brand-600" style={{ height: ROW * (journey.length - 1) }} initial={false} animate={{ scaleY: at / (journey.length - 1) }} transition={{ duration: 0.6, ease: [0.4, 0, 0.15, 1] }} />
          {journey.map((s, i) => {
            const on = i === at;
            return (
              <div
                key={s.title}
                className="absolute inset-x-0 flex h-16 items-center gap-3 rounded-[14px] border bg-white px-3 transition-[border-color,box-shadow] duration-300"
                style={{ top: i * ROW, borderColor: on ? s.color : '#dce4df', boxShadow: on ? `0 0 0 3px ${s.color}26, 0 10px 28px rgba(11,31,23,0.12)` : '0 1px 2px rgba(11,31,23,0.05)' }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border" style={{ color: s.color, background: `${s.color}14`, borderColor: `${s.color}2e` }}><s.icon className="h-4 w-4" /></span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[13.5px] font-semibold">{s.title}</span>
                  <span className="block truncate text-[12px] text-dash-500">{s.detail}</span>
                </span>
                <span className="text-right leading-tight">
                  <span className="block text-[13.5px] font-semibold tabular-nums">{s.count + (i <= at ? 1 : 0)}</span>
                  <span className="block text-[11px] text-dash-500">people</span>
                </span>
              </div>
            );
          })}
          {/* the contact */}
          <motion.span className="absolute left-0 top-4 z-10 -ml-3 sm:-ml-9" initial={false} animate={{ y: at * ROW }} transition={{ type: 'spring', stiffness: 130, damping: 20 }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-300 text-[13px] font-semibold text-forest shadow-lift ring-2 ring-white">{finished ? <Repeat className="h-3.5 w-3.5" /> : 'R'}</span>
          </motion.span>
        </div>
      </div>
    </DashFrame>
  );
}

/* ---------- Analytics: figures, the week, and the winning variant ---------- */

const week = [520, 700, 640, 860, 990, 900, 1180];
const anWay: Way[] = [
  { at: 0, on: 'chart' },
  { at: 3600, on: 'variant-b' },
  { at: 5400, on: 'use-b', click: true },
];

export function AnalyticsVisual() {
  const { ref, t, reduce } = useClock(10000, 9500);
  const p = progress(t, 200, 2000);
  const v = progress(t, 2600, 4400);
  const won = t >= 6100;
  const figures = [
    { label: 'Delivered', share: 0.972, color: '#15803d', icon: CheckCheck },
    { label: 'Read', share: 0.814, color: '#7c3aed', icon: Eye },
    { label: 'Clicked', share: 0.241, color: '#d97706', icon: MousePointerClick },
  ];
  return (
    <DashFrame
      ref={ref}
      active="dashboard"
      label="Analytics in the BigBrosAI dashboard: delivery, read and click rates, messages by day, and the winner of an A/B test"
      title="Campaign results"
      sub="Last 7 days"
      right={<span className={outlineBtn}>Export</span>}
      overlay={
        <>
          <ToastStack top t={t} items={[{ at: 6200, text: 'Variant B is now the default' }]} />
          {!reduce && <DemoCursor way={anWay} t={t} />}
        </>
      }
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {figures.map((f) => (
          <Figure key={f.label} label={f.label} value={`${(f.share * 100 * p).toFixed(1)}%`} share={f.share * p} color={f.color} icon={f.icon} />
        ))}
      </div>
      <div data-cur="chart" className={cn(panel, 'mt-3 p-4')}>
        <PanelTitle
          right={
            <span className="flex gap-3 text-[11.5px] text-dash-500">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#15803d]" />Delivered</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#7c3aed]" />Read</span>
            </span>
          }
        >
          Messages
        </PanelTitle>
        <div className="mt-3">
          <AreaChart id="analytics" p={p} labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']} series={[{ color: '#15803d', v: week }, { color: '#7c3aed', v: week.map((n) => n * 0.81) }]} />
        </div>
      </div>
      <div className={cn(panel, 'mt-3 p-4')}>
        <PanelTitle right={<span className="text-[12px] text-dash-500">Click rate</span>}>A/B test</PanelTitle>
        {[
          { k: 'A', text: 'Sale ends Sunday', rate: 20.4 },
          { k: 'B', text: 'Your 20% is waiting', rate: 24.1 },
        ].map((x, i) => (
          <div key={x.k} data-cur={i ? 'variant-b' : undefined} className="mt-2.5 flex h-8 items-center gap-3">
            <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold transition-colors duration-300', i && won ? 'bg-lime-300 text-forest' : 'bg-dash-100 text-dash-700')}>{i && won ? <Trophy className="h-3.5 w-3.5" /> : x.k}</span>
            <span className="min-w-0 flex-1">
              <span className="flex justify-between text-[12.5px]"><span className="truncate font-medium">{x.text}</span><b className="font-semibold tabular-nums">{(x.rate * v).toFixed(1)}%</b></span>
              <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-dash-100">
                <span className={cn('block h-full origin-left rounded-full', i ? 'bg-brand-600' : 'bg-dash-400')} style={{ transform: `scaleX(${(x.rate / 30) * v})` }} />
              </span>
            </span>
            <span className="w-[4.6rem] shrink-0">
              {i ? (
                <span data-cur="use-b" className={cn(won ? outlineBtn : primaryBtn, 'h-8 justify-center px-0 transition-colors')}>{won ? 'In use' : <><Plus className="h-3 w-3" /> Use B</>}</span>
              ) : null}
            </span>
          </div>
        ))}
      </div>
    </DashFrame>
  );
}
