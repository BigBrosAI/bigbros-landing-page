"use client";

import { useCallback, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import { BrandIcon } from '@/components/landing/brand-icon';
import { inr } from '@/components/landing/dash-ui';
import { HeroPhone, T } from '@/components/landing/hero-phone';
import { ChatAvatar } from '@/components/landing/live-chat-ui';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

/*
 * Illustrative stage around the hero phone — demo data only.
 *
 * The phone is the customer's side; the dashboard window behind it is the business's
 * side of the same conversation. One GSAP timeline drives the window, and its playhead
 * follows the phone's clock: a campaign goes out, the customer writes in, AI answers,
 * the payment lands and the order syncs.
 * React renders this markup once; the timeline owns everything marked `js-*`.
 */

const s = (ms: number) => ms / 1000;
const ROW = 56; // height of a live-chat row
const OUTRO = s(T.loop) - 0.75;

const totals = { sent: 4812, delivered: 4668, read: 3917, ctr: 24.1, open: 14 };

/** Children share one grid cell, so states can swap in place without moving the layout. */
const stack = 'grid [&>*]:col-start-1 [&>*]:row-start-1';

function Status({ tone, className, children }: { tone: 'blue' | 'green' | 'amber'; className?: string; children: string }) {
  const tones = { blue: 'text-sky-700', green: 'text-brand-700', amber: 'text-amber-700' };
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap text-[12px] font-medium', tones[tone], className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

function PaneHeading({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <div className="min-w-0">
        <p className="font-display text-[17px] font-bold leading-6 tracking-tight">{title}</p>
        <p className="truncate text-[12px] text-dash-500">{sub}</p>
      </div>
      {children}
    </div>
  );
}

/** Delivered sits inside sent, and read inside delivered, so one bar in one hue shows the drop-off. */
const metrics = [
  { key: 'sent', label: 'Sent', color: 'bg-brand-200', at: 0.2, duration: 2.6 },
  { key: 'delivered', label: 'Delivered', color: 'bg-brand-500', at: 0.6, duration: 3.4 },
  { key: 'read', label: 'Read', color: 'bg-brand-800', at: 1.2, duration: 5.2 },
] as const;

function CampaignPane() {
  return (
    <>
      <PaneHeading title="Diwali sale" sub="Broadcast campaign">
        <span className={cn(stack, 'justify-items-end')}>
          <Status tone="blue" className="js-sending">Sending</Status>
          <Status tone="green" className="js-completed invisible">Completed</Status>
        </span>
      </PaneHeading>
      <div className="relative mt-4 h-3 overflow-hidden rounded-full bg-dash-100">
        {metrics.map((m) => (
          <span key={m.key} className={cn(`js-bar js-bar-${m.key} absolute inset-0 -translate-x-full rounded-full`, m.color)} />
        ))}
      </div>
      <dl className="mt-2 divide-y divide-dash-100 text-[13px]">
        {metrics.map((m) => (
          <div key={m.key} className="flex h-9 items-center gap-2">
            <span aria-hidden className={cn('h-2 w-2 rounded-[2px]', m.color)} />
            <dt className="text-dash-600">{m.label}</dt>
            <dd className={`js-n-${m.key} ml-auto font-semibold tabular-nums`}>0</dd>
          </div>
        ))}
        <div className="flex h-9 items-center">
          <dt className="text-dash-600">Click-through</dt>
          <dd className="js-n-ctr ml-auto font-semibold tabular-nums">0.0%</dd>
        </div>
      </dl>
    </>
  );
}

const waiting = [
  { name: 'Sana M.', text: 'Ship to Pune?', who: 'AI agent', time: '10:21', tint: 2 },
  { name: 'Imran S.', text: 'Payment failed, help!', who: 'Priya', time: '10:18', tint: 4 },
  { name: 'Neha P.', text: 'Is COD available?', who: 'AI agent', time: '10:09', tint: 5 },
];

function ChatItem({ name, time, tint, text, who, className, style }: { name: string; time: string; tint: number; text: React.ReactNode; who: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <li className={cn('absolute inset-x-0 top-0 flex items-center gap-2.5 rounded-xl px-2.5', className)} style={{ height: ROW, ...style }}>
      <ChatAvatar name={name} tint={tint} size={36} />
      <span className="min-w-0 flex-1 leading-[18px]">
        <span className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[13px] font-semibold">{name}</span>
          <span className="text-[11px] tabular-nums text-dash-500">{time}</span>
        </span>
        <span className="flex items-baseline justify-between gap-2 text-[12px] text-dash-500">
          <span className="min-w-0 truncate">{text}</span>
          <span className="shrink-0 text-[11.5px] font-medium text-dash-700">{who}</span>
        </span>
      </span>
    </li>
  );
}

function InboxPane() {
  return (
    <>
      <PaneHeading title="Live chat" sub="AI resolved 82% of chats today">
        <span className="shrink-0 text-[12px] font-medium tabular-nums text-dash-600">
          <span className="js-open">{totals.open}</span> open
        </span>
      </PaneHeading>
      {/* rows are inset, so their avatars line up with the heading */}
      <ul className="relative -mx-2.5 mt-2.5 overflow-hidden" style={{ height: ROW * 3 }}>
        {/* the customer on the phone */}
        <ChatItem
          name="Rahul K."
          time="10:24"
          tint={0}
          className="js-rahul invisible bg-brand-50"
          text={
            <span className={stack}>
              <span className="js-line">Linen kurta in M?</span>
              <span className="js-line invisible">Olive please 😍</span>
              <span className="js-line invisible">Order #1042</span>
            </span>
          }
          who={
            <span className={cn(stack, 'justify-items-end')}>
              <span className="js-agent invisible">AI agent</span>
              <span className="js-paid invisible font-semibold text-brand-700">Paid</span>
            </span>
          }
        />
        {waiting.map((c, i) => (
          <ChatItem key={c.name} {...c} className="js-row" style={{ transform: `translateY(${i * ROW}px)` }} />
        ))}
      </ul>
    </>
  );
}

/** A one-line table that is empty until its event in the chat fills it. */
function Ledger({ id, title, brand, via, empty, name, detail, children }: { id: 'pay' | 'order'; title: string; brand: 'shopify' | 'whatsapp'; via: string; empty: string; name: string; detail: string; children: React.ReactNode }) {
  return (
    <>
      <div className="flex items-center justify-between text-[12px]">
        <span className="font-semibold">{title}</span>
        <span className="flex items-center gap-1.5 text-dash-600">
          <BrandIcon slug={brand} className="h-3.5 w-3.5" /> {via}
        </span>
      </div>
      <div className={cn(stack, 'mt-2 h-14 items-center')}>
        <p className={`js-${id}-empty text-[12.5px] text-dash-500`}>{empty}</p>
        <div className={`js-${id}-row invisible relative -mx-2.5 flex h-14 items-center justify-between gap-3 rounded-xl bg-white px-2.5 ring-1 ring-inset ring-dash-200`}>
          <span aria-hidden className={`js-${id}-flash absolute inset-0 rounded-xl bg-brand-200 opacity-0`} />
          <span className="relative min-w-0 leading-[18px]">
            <span className="block truncate text-[13px] font-semibold">{name}</span>
            <span className="block truncate text-[12px] text-dash-500">{detail}</span>
          </span>
          <span className="relative flex shrink-0 flex-col items-end leading-[18px]">
            <span className="text-[13px] font-semibold tabular-nums">₹1,299.00</span>
            {children}
          </span>
        </div>
      </div>
    </>
  );
}

/**
 * The dashboard, open behind the phone. The phone covers the middle, so everything
 * lives in the two bays beside it: 19rem is the phone, 1.25rem the gap next to it.
 */
function DashboardWindow() {
  const bay = 'w-[calc(50%-9.5rem)]';
  const left = cn(bay, 'js-bay pl-5 pr-6 xl:pl-7 xl:pr-9');
  const right = cn(bay, 'js-bay ml-auto pl-6 pr-5 xl:pl-9 xl:pr-7');
  return (
    <div className="js-window overflow-hidden rounded-[20px] border border-dash-200 bg-white text-dash-900 shadow-[0_40px_80px_-48px_rgba(11,46,35,0.45)]">
      <div className="flex h-[52px] items-center justify-between border-b border-dash-200 px-5 xl:px-7">
        <span className="flex items-center gap-2.5">
          <Image src="/favicon.png" alt="" width={24} height={24} className="rounded-md" />
          <span className="font-display text-[14px] font-semibold">Hearth &amp; Loom</span>
          <span className="rounded bg-forest px-1.5 py-px font-mono text-[10.5px] font-medium tracking-[0.1em] text-lime-300">PRO</span>
        </span>
        <Status tone="green">Online</Status>
      </div>
      <div className="flex py-5">
        <div className={left}><CampaignPane /></div>
        <div className={right}><InboxPane /></div>
      </div>
      <div className="flex border-t border-dash-200 bg-dash-50 pb-4 pt-3.5">
        <div className={left}>
          <Ledger id="order" title="Orders" brand="shopify" via="Shopify" empty="Waiting for orders" name="#1042 · Rahul K." detail="Linen kurta × 1">
            <Status tone="green">Synced</Status>
          </Ledger>
        </div>
        <div className={right}>
          <Ledger id="pay" title="Payments" brand="whatsapp" via="WhatsApp Pay" empty="Ready to collect" name="Rahul K." detail="UPI">
            <span className={cn(stack, 'justify-items-end')}>
              <Status tone="amber" className="js-pay-pending">Pending</Status>
              <Status tone="green" className="js-pay-paid invisible">Paid</Status>
            </span>
          </Ledger>
        </div>
      </div>
    </div>
  );
}

/** On small screens the window is hidden, so one line under the phone carries the same story. */
const captions = [
  { at: 0.3, from: 'Campaigns', text: `Sent to ${inr(totals.sent)} customers` },
  { at: s(T.send) + 0.3, from: 'Live chat', text: 'New chat, assigned to AI agent' },
  { at: s(T.reply1), from: 'Live chat', text: 'AI answered from your catalogue' },
  { at: s(T.success), from: 'Payments', text: '₹1,299 received by UPI' },
  { at: s(T.reply2), from: 'Orders', text: '#1042 synced to Shopify' },
];

function buildStory(q: gsap.utils.SelectorFunc) {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.5, ease: 'power3.out' } });
  const text = (sel: string, value: string) => {
    q(sel).forEach((el: Element) => {
      if (el.textContent !== value) el.textContent = value;
    });
  };
  /** Count a number up in place. */
  const count = (sel: string, to: number, at: number, duration: number, format: (n: number) => string = inr) => {
    const n = { v: 0 };
    tl.to(n, { v: to, duration, ease: 'power2.out', onUpdate: () => text(sel, format(n.v)) }, at);
    return n;
  };
  /** Tint a row for a moment, to show that it just changed. */
  const flash = (sel: string, at: number) => {
    tl.fromTo(q(sel), { opacity: 0.7 }, { opacity: 0, duration: 1.1, ease: 'power1.out', immediateRender: false }, at);
  };
  const swap = (from: Element | Element[], to: Element | Element[], at: number) => {
    tl.to(from, { autoAlpha: 0, y: -6, duration: 0.2, ease: 'power2.in' }, at).fromTo(to, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.35 }, at + 0.18);
  };
  /** Undo a swap. Plain `to` tweens, so nothing is rendered ahead of time. */
  const restore = (from: Element[], to: Element[]) => {
    tl.to(from, { autoAlpha: 0, y: 6, duration: 0.2, ease: 'power2.in' }, OUTRO).to(to, { autoAlpha: 1, y: 0, duration: 0.35 }, OUTRO + 0.18);
  };
  const ripple = (at: number) => {
    tl.fromTo(
      q('.js-ripple'),
      { scale: 0.55, opacity: 0.55 },
      { scale: 1.25, opacity: 0, duration: 1.8, stagger: 0.22, ease: 'power2.out', immediateRender: false },
      at
    );
  };
  gsap.set(q('.js-bar'), { x: 0, xPercent: -100 }); // take over from the CSS starting offset

  // 1. The campaign goes out and reaches the phone.
  const counters: { sel: string; n: { v: number }; format: (n: number) => string }[] = metrics.map(({ key, at, duration }) => {
    tl.fromTo(q(`.js-bar-${key}`), { xPercent: -100 }, { xPercent: (totals[key] / totals.sent - 1) * 100, duration, ease: 'power2.out' }, at);
    return { sel: `.js-n-${key}`, n: count(`.js-n-${key}`, totals[key], at, duration), format: inr };
  });
  const pct = (n: number) => `${n.toFixed(1)}%`;
  counters.push({ sel: '.js-n-ctr', n: count('.js-n-ctr', totals.ctr, 1.8, 4.6, pct), format: pct });
  swap(q('.js-sending'), q('.js-completed'), 6.4);

  // 2. The customer writes in: their chat takes the top slot and AI picks it up.
  const send = s(T.send);
  const arrive = send + 0.55;
  const open = { v: totals.open };
  tl.to(q('.js-row'), { y: `+=${ROW}`, duration: 0.6, ease: 'power3.inOut', stagger: { each: 0.04, from: 'end' } }, arrive - 0.12)
    .to(q('.js-row')[2], { autoAlpha: 0, duration: 0.25 }, arrive - 0.12)
    .fromTo(q('.js-rahul'), { autoAlpha: 0, y: -ROW * 0.6 }, { autoAlpha: 1, y: 0 }, arrive + 0.12)
    .to(open, { v: totals.open + 1, duration: 0.01, onUpdate: () => text('.js-open', String(Math.round(open.v))) }, arrive + 0.12);
  tl.fromTo(q('.js-agent'), { autoAlpha: 0 }, { autoAlpha: 1 }, arrive + 0.6);

  // 3. AI answers, and the customer picks a colour.
  const lines = q('.js-line');
  swap(lines[0], lines[1], s(T.me2) + 0.5);

  // 4. The order goes out unpaid, then the payment lands. This is the high point, so it gets the ripple.
  swap(q('.js-pay-empty'), q('.js-pay-row'), s(T.order) + 0.4);
  const paid = s(T.success);
  ripple(paid);
  flash('.js-pay-flash', paid + 0.3);
  swap(q('.js-pay-pending'), q('.js-pay-paid'), paid + 0.3);
  swap(q('.js-agent'), q('.js-paid'), paid + 0.5);

  // 5. The order reaches the store.
  const synced = s(T.reply2) + 0.4;
  swap(q('.js-order-empty'), q('.js-order-row'), synced);
  flash('.js-order-flash', synced + 0.2);
  swap(lines[1], lines[2], synced);

  // Captions for small screens.
  const caps = q('.js-caption');
  captions.forEach((c, i) => {
    if (i) swap(caps[i - 1], caps[i], c.at);
    else tl.fromTo(caps[0], { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0 }, c.at);
  });

  // Outro: put everything back where the loop starts, so the restart has no jump.
  tl.addLabel('outro', OUTRO);
  tl.to(q('.js-rahul'), { autoAlpha: 0, y: -ROW * 0.6, duration: 0.35, ease: 'power2.in' }, 'outro')
    .to(q('.js-row'), { y: `-=${ROW}`, duration: 0.55, ease: 'power3.inOut' }, 'outro+=0.12')
    .to(q('.js-row')[2], { autoAlpha: 1, duration: 0.3 }, 'outro+=0.35')
    .to(open, { v: totals.open, duration: 0.01, onUpdate: () => text('.js-open', String(Math.round(open.v))) }, 'outro+=0.12')
    .to(q('.js-bar'), { xPercent: -100, duration: 0.6, ease: 'power3.inOut' }, 'outro')
    .to(caps[caps.length - 1], { autoAlpha: 0, y: -6, duration: 0.25, ease: 'power2.in' }, 'outro');
  restore(q('.js-completed'), q('.js-sending'));
  restore(q('.js-pay-row'), q('.js-pay-empty'));
  restore(q('.js-order-row'), q('.js-order-empty'));
  counters.forEach(({ sel, n, format }) => {
    tl.to(n, { v: 0, duration: 0.6, ease: 'power3.inOut', onUpdate: () => text(sel, format(n.v)) }, 'outro');
  });
  tl.set({}, {}, s(T.loop));
  return tl;
}

export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const story = useRef<gsap.core.Timeline | null>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const stage = root.current!;
      const q = gsap.utils.selector(stage);
      story.current = buildStory(q);

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        // The window opens out from behind the phone the first time the stage is seen.
        // The clip reaches past the edges at the end, to leave room for the shadow.
        intro.current = gsap
          .timeline({ paused: true })
          .fromTo(
            q('.js-window'),
            { autoAlpha: 0, clipPath: 'inset(-10% 38% -30% 38%)' },
            { autoAlpha: 1, clipPath: 'inset(-10% -10% -30% -10%)', duration: 1.1, ease: 'expo.out', clearProps: 'clipPath' },
            0.25
          )
          .from(q('.js-bay'), { autoAlpha: 0, duration: 0.5, stagger: 0.06, ease: 'none' }, 0.5);

        // The window drifts a little with the pointer, so the phone reads as being in front.
        const x = gsap.quickTo(q('.js-depth'), 'x', { duration: 0.8, ease: 'power3' });
        const y = gsap.quickTo(q('.js-depth'), 'y', { duration: 0.8, ease: 'power3' });
        const move = (dx: number, dy: number) => { x(dx * 12); y(dy * 12); };
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          const r = stage.getBoundingClientRect();
          move((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
        };
        const onLeave = () => move(0, 0);
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerleave', onLeave);
        return () => {
          intro.current = null;
          stage.removeEventListener('pointermove', onMove);
          stage.removeEventListener('pointerleave', onLeave);
        };
      });

      return () => {
        mm.revert();
        story.current = null;
      };
    },
    { scope: root }
  );

  // The phone's clock ticks 20 times a second and stops off-screen. Easing the playhead
  // towards each tick keeps the stage in step with the chat at full frame rate.
  const follow = useCallback((ms: number, still: boolean) => {
    const tl = story.current;
    if (!tl) return;
    const t = ms / 1000;
    if (!still && ms > 0) intro.current?.play();
    if (still || Math.abs(t - tl.time()) > 0.6) {
      gsap.killTweensOf(tl);
      tl.time(t);
    } else {
      gsap.to(tl, { time: t, duration: 0.1, ease: 'none', overwrite: true });
    }
  }, []);

  return (
    <div ref={root} className="relative mx-auto max-w-6xl text-left" aria-label="Illustrative product demo">
      {/* rings behind the phone; the ripples fire when the payment lands */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[54rem] w-[54rem] -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 800 800" className="h-full w-full motion-safe:animate-[spin_160s_linear_infinite]">
          {[140, 220, 300, 380].map((r, i) => (
            <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#16a34a" strokeOpacity={0.14 - i * 0.025} strokeWidth="1.2" strokeDasharray="5 7" />
          ))}
        </svg>
        {[0, 1, 2].map((i) => (
          <span key={i} className="js-ripple absolute inset-[12%] rounded-full border-2 border-brand-500 opacity-0" />
        ))}
      </div>

      <div className="js-depth absolute inset-x-0 top-[5.75rem] hidden lg:block">
        <DashboardWindow />
      </div>

      <div className="relative flex justify-center">
        <HeroPhone showEvents={false} onTick={follow} />
      </div>

      <div className="relative mx-auto mt-6 h-11 max-w-[20rem] lg:hidden" aria-hidden>
        {captions.map((c) => (
          <p key={c.text} className="js-caption invisible absolute inset-0 flex items-center gap-2 whitespace-nowrap rounded-xl border border-dash-200 bg-white px-3.5 text-[12.5px]">
            <span className="text-dash-500">{c.from}</span>
            <span className="ml-auto font-semibold text-dash-900">{c.text}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
