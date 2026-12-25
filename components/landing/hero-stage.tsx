"use client";

import { useCallback, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Bot, Check, Megaphone, MessageCircle, Sparkles } from 'lucide-react';
import { BrandTile } from '@/components/landing/brand-icon';
import { HeroPhone, T } from '@/components/landing/hero-phone';
import { cn } from '@/lib/utils';

gsap.registerPlugin(useGSAP);

/*
 * Illustrative stage around the hero phone — demo data only.
 *
 * One GSAP timeline tells the whole story, and its playhead follows the phone's
 * clock: a campaign goes out, the customer writes in, AI answers, the payment
 * lands and the order syncs. Every card reacts to what happens in the chat.
 * React renders this markup once; the timeline owns everything marked `js-*`.
 */

const s = (ms: number) => ms / 1000;
const ROW = 56; // height of a live-chat row plus its gap
const OUTRO = s(T.loop) - 0.75;

const totals = { sent: 4812, delivered: 4668, read: 3917, ctr: 24.1, open: 14, paid: 1299 };
const inr = (n: number) => Math.round(n).toLocaleString('en-IN');

const card = 'w-[17rem] rounded-3xl border border-border/80 bg-card/95 p-4 shadow-lift';

function CampaignCard() {
  const rows = [
    { key: 'sent', label: 'Sent', color: 'bg-brand-500' },
    { key: 'delivered', label: 'Delivered', color: 'bg-sky-500' },
    { key: 'read', label: 'Read', color: 'bg-amber-400' },
  ];
  return (
    <div className={cn('js-campaign', card)}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <Megaphone className="h-4 w-4" />
          </span>
          Diwali sale
        </span>
        <span className="grid justify-items-end text-[10.5px] font-semibold [&>*]:col-start-1 [&>*]:row-start-1">
          <span className="js-sending rounded-full bg-sky-50 px-2 py-0.5 text-sky-700">● Sending</span>
          <span className="js-completed invisible rounded-full bg-brand-50 px-2 py-0.5 text-brand-800">Completed</span>
        </span>
      </div>
      <div className="mt-4 space-y-3">
        {rows.map((r) => (
          <div key={r.key}>
            <div className="flex justify-between text-[12px]">
              <span className="text-muted-foreground">{r.label}</span>
              <span className={`js-n-${r.key} font-semibold tabular-nums`}>0</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className={cn(`js-bar js-bar-${r.key} h-full -translate-x-full rounded-full`, r.color)} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center justify-between border-t border-border pt-3 text-[12px]">
        <span className="text-muted-foreground">Click-through</span>
        <span className="js-n-ctr font-semibold tabular-nums text-brand-700">0.0%</span>
      </p>
    </div>
  );
}

const waiting = [
  { name: 'Sana M.', text: 'Ship to Pune?', who: 'AI agent', ai: true },
  { name: 'Imran S.', text: 'Payment failed, help!', who: 'Priya', ai: false },
  { name: 'Neha P.', text: 'Is COD available?', who: 'AI agent', ai: true },
];
const badge = 'flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold';
const row = 'absolute inset-x-0 top-0 flex h-12 items-center gap-2.5 rounded-2xl px-2.5';
const avatar = 'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold';
/** Avatar tints used by the dashboard's chat list. */
const tones = ['bg-[#FEF3C7] text-[#92400E]', 'bg-[#CCFBF1] text-[#115E59]', 'bg-[#FFEDD5] text-[#9A3412]'];

function AgentBadge({ who, ai, className }: { who: string; ai: boolean; className?: string }) {
  return (
    <span className={cn(badge, ai ? 'bg-violet-50 text-violet-700' : 'bg-white text-ink-600 ring-1 ring-border', className)}>
      {ai && <Bot className="h-3 w-3" />}
      {who}
    </span>
  );
}

function InboxCard() {
  return (
    <div className={cn('js-inbox', card)}>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-[13px] font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
            <MessageCircle className="h-4 w-4" />
          </span>
          Live chat
        </span>
        <span className="text-[11px] tabular-nums text-muted-foreground">
          <span className="js-open">{totals.open}</span> open
        </span>
      </div>
      <ul className="relative mt-3 h-40 overflow-hidden">
        {/* the customer on the phone */}
        <li className={cn('js-rahul invisible bg-brand-50', row)}>
          <span className={cn(avatar, 'bg-brand-100 text-brand-800')}>R</span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[12.5px] font-semibold">Rahul K.</span>
            <span className="grid text-[11.5px] text-muted-foreground [&>*]:col-start-1 [&>*]:row-start-1 [&>*]:truncate">
              <span className="js-line">Linen kurta in M?</span>
              <span className="js-line invisible">Olive please 😍</span>
              <span className="js-line invisible">Order #1042</span>
            </span>
          </span>
          <span className="grid items-center justify-items-end [&>*]:col-start-1 [&>*]:row-start-1">
            <AgentBadge who="AI agent" ai className="js-agent invisible" />
            <span className={cn(badge, 'js-paid invisible bg-brand-700 text-white')}>
              <Check className="h-3 w-3" strokeWidth={3} /> Paid
            </span>
          </span>
        </li>
        {waiting.map((c, i) => (
          <li key={c.name} className={cn('js-row bg-muted/50', row)} style={{ transform: `translateY(${i * ROW}px)` }}>
            <span className={cn(avatar, tones[i])}>{c.name[0]}</span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[12.5px] font-semibold">{c.name}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">{c.text}</span>
            </span>
            <AgentBadge who={c.who} ai={c.ai} />
          </li>
        ))}
      </ul>
      <p className="mt-3 flex items-center gap-1.5 border-t border-border pt-3 text-[12px] text-muted-foreground">
        <Sparkles className="js-spark h-3.5 w-3.5 text-violet-600" /> AI resolved <b className="text-foreground">82%</b> of chats today
      </p>
    </div>
  );
}

/** A small card that waits quietly, then swaps to its result when the event lands. */
function Chip({ name, brand, idle, done }: { name: string; brand: 'shopify' | 'whatsapp'; idle: [string, string]; done: [React.ReactNode, string] }) {
  return (
    <div className={`js-${name} flex w-[14.5rem] items-center gap-2.5 rounded-2xl border border-border/80 bg-card/95 px-3.5 py-2.5 shadow-lift`}>
      <span className="relative flex">
        <span aria-hidden className={`js-${name}-ping absolute inset-0 rounded-[9px] bg-brand-500 opacity-0`} />
        <BrandTile slug={brand} size={30} />
      </span>
      <span className="grid flex-1 leading-tight [&>*]:col-start-1 [&>*]:row-start-1">
        {[idle, done].map(([title, detail], i) => (
          <span key={i} className={cn(i ? `js-${name}-done invisible` : `js-${name}-idle`)}>
            <span className="block text-[12.5px] font-semibold tabular-nums">{title}</span>
            <span className="block text-[11.5px] text-muted-foreground">{detail}</span>
          </span>
        ))}
      </span>
      <span className={`js-${name}-check invisible flex h-5 w-5 items-center justify-center rounded-full bg-brand-700 text-white`}>
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
    </div>
  );
}

/** Which side of the phone each connector leaves from, and how far down the phone it lands (0–1). */
const links = [
  { id: 'campaign', side: 'left', at: 0.3 },
  { id: 'inbox', side: 'right', at: 0.36 },
  { id: 'order', side: 'left', at: 0.7 },
  { id: 'pay', side: 'right', at: 0.74 },
] as const;

/** On small screens the cards are hidden, so one line under the phone carries the same story. */
const captions = [
  { at: 0.3, icon: <Megaphone className="h-4 w-4 text-brand-700" />, text: `Campaign sent to ${inr(totals.sent)} customers` },
  { at: s(T.send) + 0.3, icon: <Bot className="h-4 w-4 text-violet-700" />, text: 'New chat, assigned to AI agent' },
  { at: s(T.reply1), icon: <Sparkles className="h-4 w-4 text-violet-600" />, text: 'AI answered from your catalogue' },
  { at: s(T.success), icon: <BrandTile slug="whatsapp" size={20} />, text: '₹1,299 received on WhatsApp Pay' },
  { at: s(T.reply2), icon: <BrandTile slug="shopify" size={20} />, text: 'Order #1042 synced to Shopify' },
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
  /** A pulse of light along a connector; `out` runs from the phone to the card. */
  const beam = (id: string, at: number, out = true) => {
    tl.fromTo(
      q(`.js-beam-${id}`),
      { strokeDashoffset: out ? 30 : -105 },
      { strokeDashoffset: out ? -105 : 30, duration: 0.75, ease: 'power2.inOut', immediateRender: false },
      at
    );
  };
  const nudge = (sel: string, at: number) => {
    tl.to(q(sel), { scale: 1.035, duration: 0.16, ease: 'power2.out' }, at).to(q(sel), { scale: 1, duration: 0.55, ease: 'back.out(2.5)' }, at + 0.16);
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
  const pop = (sel: string, at: number) => {
    tl.fromTo(q(sel), { autoAlpha: 0, scale: 0.5 }, { autoAlpha: 1, scale: 1, duration: 0.45, ease: 'back.out(2.2)' }, at);
  };

  gsap.set(q('.js-bar'), { x: 0, xPercent: -100 }); // take over from the CSS starting offset

  // 1. The campaign goes out and reaches the phone.
  beam('campaign', 0.15, false);
  const metrics: ['sent' | 'delivered' | 'read', number, number][] = [
    ['sent', 0.2, 2.6],
    ['delivered', 0.6, 3.4],
    ['read', 1.2, 5.2],
  ];
  const counters: { sel: string; n: { v: number }; format: (n: number) => string }[] = metrics.map(([key, at, duration]) => {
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
  beam('inbox', send);
  nudge('.js-inbox', arrive);
  tl.to(q('.js-row'), { y: `+=${ROW}`, duration: 0.6, ease: 'power3.inOut', stagger: { each: 0.04, from: 'end' } }, arrive - 0.12)
    .to(q('.js-row')[2], { autoAlpha: 0, duration: 0.25 }, arrive - 0.12)
    .fromTo(q('.js-rahul'), { autoAlpha: 0, y: -ROW * 0.6, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, ease: 'back.out(1.5)' }, arrive + 0.12)
    .to(open, { v: totals.open + 1, duration: 0.01, onUpdate: () => text('.js-open', String(Math.round(open.v))) }, arrive + 0.12);
  pop('.js-agent', arrive + 0.6);

  // 3. AI answers.
  beam('inbox', s(T.reply1) - 0.65, false);
  tl.fromTo(q('.js-spark'), { rotation: 0, scale: 1 }, { rotation: 180, scale: 1.45, duration: 0.35, repeat: 1, yoyo: true, ease: 'power2.inOut' }, s(T.reply1) - 0.7);
  const lines = q('.js-line');
  beam('inbox', s(T.me2));
  swap(lines[0], lines[1], s(T.me2) + 0.5);

  // 4. The payment lands. This is the high point, so it gets the ripple.
  const paid = s(T.success);
  ripple(paid);
  beam('pay', paid + 0.05);
  nudge('.js-pay', paid + 0.6);
  swap(q('.js-pay-idle'), q('.js-pay-done'), paid + 0.6);
  count('.js-amount', totals.paid, paid + 0.75, 0.8);
  pop('.js-pay-check', paid + 0.95);
  tl.fromTo(q('.js-pay-ping'), { scale: 1, opacity: 0.6 }, { scale: 2.4, opacity: 0, duration: 0.9, immediateRender: false }, paid + 0.65);
  tl.to(q('.js-agent'), { autoAlpha: 0, scale: 0.7, duration: 0.2 }, paid + 0.8);
  pop('.js-paid', paid + 0.95);

  // 5. The order reaches the store.
  const synced = s(T.reply2);
  beam('order', synced);
  nudge('.js-order', synced + 0.55);
  swap(q('.js-order-idle'), q('.js-order-done'), synced + 0.55);
  swap(lines[1], lines[2], synced + 0.55);
  pop('.js-order-check', synced + 0.9);
  tl.fromTo(q('.js-order-ping'), { scale: 1, opacity: 0.6 }, { scale: 2.4, opacity: 0, duration: 0.9, immediateRender: false }, synced + 0.6);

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
    .to(q('.js-pay-check, .js-order-check'), { autoAlpha: 0, scale: 0.5, duration: 0.25, ease: 'power2.in' }, 'outro')
    .to(caps[caps.length - 1], { autoAlpha: 0, y: -6, duration: 0.25, ease: 'power2.in' }, 'outro');
  restore(q('.js-completed'), q('.js-sending'));
  restore(q('.js-pay-done'), q('.js-pay-idle'));
  restore(q('.js-order-done'), q('.js-order-idle'));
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

      // Connectors are measured, so they always meet the cards. offset* ignores transforms.
      const draw = () => {
        const phone = q('.js-phone')[0] as HTMLElement;
        const phoneX = { left: phone.offsetLeft + 8, right: phone.offsetLeft + phone.offsetWidth - 8 };
        links.forEach(({ id, side, at }) => {
          const el = q(`.js-at-${id}`)[0] as HTMLElement;
          const x = side === 'left' ? el.offsetLeft + el.offsetWidth - 10 : el.offsetLeft + 10;
          const y = el.offsetTop + el.offsetHeight / 2;
          const px = phoneX[side];
          const py = phone.offsetTop + phone.offsetHeight * at;
          const mid = (px + x) / 2;
          q(`.js-link-${id}`).forEach((p: Element) => p.setAttribute('d', `M${px} ${py}C${mid} ${py} ${mid} ${y} ${x} ${y}`));
        });
      };
      draw();
      const ro = new ResizeObserver(draw);
      ro.observe(stage);

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        // Cards slide out from behind the phone the first time the stage is seen.
        intro.current = gsap
          .timeline({ paused: true, defaults: { duration: 1.1, ease: 'expo.out' } })
          .from(q('.js-enter'), { x: (_i: number, el: HTMLElement) => (el.dataset.side === 'left' ? 150 : -150), scale: 0.86, autoAlpha: 0, stagger: 0.09 }, 0.25)
          .from(q('.js-links'), { autoAlpha: 0, duration: 0.8, ease: 'none' }, 0.95);

        // Nearer cards follow the pointer further, which gives the stage depth.
        const layers = q('.js-depth').map((el: Element) => ({
          depth: Number((el as HTMLElement).dataset.depth),
          x: gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power3' }),
          y: gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power3' }),
        }));
        const move = (dx: number, dy: number) => layers.forEach((l) => { l.x(dx * l.depth); l.y(dy * l.depth); });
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
        ro.disconnect();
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

      <svg aria-hidden className="js-links pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block">
        {links.map(({ id }) => (
          <g key={id} fill="none" strokeLinecap="round">
            <path className={`js-link-${id}`} stroke="#16a34a" strokeOpacity="0.22" strokeWidth="1.5" />
            {/* parked just before the start of the path: invisible until the timeline sends it */}
            <path className={`js-link-${id} js-beam-${id}`} pathLength={100} stroke="#16a34a" strokeWidth="3" strokeDasharray="28 200" strokeDashoffset="30" />
          </g>
        ))}
      </svg>

      <div className="flex justify-center">
        <div className="js-phone relative">
          <HeroPhone showEvents={false} onTick={follow} />
        </div>
      </div>

      <div className="relative mx-auto mt-6 h-11 max-w-[19rem] lg:hidden" aria-hidden>
        {captions.map((c) => (
          <p key={c.text} className="js-caption invisible absolute inset-0 flex items-center justify-center gap-2 rounded-full border border-border/80 bg-card px-3 text-[12.5px] font-semibold shadow-card">
            {c.icon}
            {c.text}
          </p>
        ))}
      </div>

      <Placed id="campaign" side="left" depth={14} className="left-0 top-16 xl:left-6">
        <CampaignCard />
      </Placed>
      <Placed id="inbox" side="right" depth={18} className="right-0 top-28 xl:right-6">
        <InboxCard />
      </Placed>
      <Placed id="order" side="left" depth={30} className="bottom-24 left-4 xl:left-24">
        <Chip name="order" brand="shopify" idle={['Shopify connected', 'Waiting for orders']} done={['Order #1042 synced', 'From WhatsApp chat']} />
      </Placed>
      <Placed id="pay" side="right" depth={36} className="bottom-10 right-4 xl:right-28">
        <Chip
          name="pay"
          brand="whatsapp"
          idle={['WhatsApp Pay', 'Ready to collect']}
          done={[<>₹<span className="js-amount">{inr(totals.paid)}</span> received</>, 'WhatsApp Pay · UPI']}
        />
      </Placed>
    </div>
  );
}

/** Position, pointer depth and entrance each get their own element, so their transforms never fight. */
function Placed({ id, side, depth, className, children }: { id: string; side: 'left' | 'right'; depth: number; className: string; children: React.ReactNode }) {
  return (
    <div className={cn(`js-at-${id} absolute hidden lg:block`, className)}>
      <div className="js-depth" data-depth={depth}>
        <div className="js-enter" data-side={side}>
          {children}
        </div>
      </div>
    </div>
  );
}
