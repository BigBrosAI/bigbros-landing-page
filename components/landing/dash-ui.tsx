"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useAnimate } from 'framer-motion';
import { Blocks, CircleCheck, FileText, LayoutDashboard, Mail, Megaphone, MessagesSquare, Settings, Target, Workflow } from 'lucide-react';
import { cn } from '@/lib/utils';

/*
 * Building blocks of the product dashboard (frontend-main-v2), shared by every demo on
 * the site so they all look and move the same way.
 */

/**
 * Cursor script: at `at` ms the pointer sets off for the element marked
 * `data-cur={on}`, and `click`s once it is there (CLICK ms later). Targets are
 * measured in the page, so they stay right when a screen's layout changes.
 */
export type Way = { at: number; on: string; click?: boolean; dur?: number };
const TRAVEL = 620;
export const CLICK = 700;

export function useFitScale(width: number) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);
  return { box, scale };
}

/** Pointer that follows a `Way` script inside its (scaled) parent. Children are carried along. */
export function DemoCursor({ way, t, children }: { way: Way[]; t: number; children?: React.ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const last = useRef({ on: '', x: 0, y: 0 });
  const cur = way.findLast((w) => t >= w.at) ?? way[0];
  const clicking = way.some((w) => w.click && t >= w.at + CLICK - 60 && t < w.at + CLICK + 260);

  useEffect(() => {
    const el = scope.current;
    const root = el?.parentElement;
    const target = root?.querySelector(`[data-cur="${cur.on}"]`);
    if (!root || !target) return;
    const r = root.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const k = r.width / root.offsetWidth || 1;
    const x = (b.left + Math.min(b.width / 2, 130 * k) - r.left) / k;
    const y = (b.top + b.height / 2 - r.top) / k;
    const p = last.current;
    if (p.on === cur.on && Math.abs(p.x - x) < 2 && Math.abs(p.y - y) < 2) return;
    const first = !p.on;
    // Until the clock runs, keep the first placement open so it is always applied.
    if (!first || t > 0) last.current = { on: cur.on, x, y };
    animate(el, { x, y }, first ? { duration: 0 } : { duration: (cur.dur ?? TRAVEL) / 1000, ease: cur.dur ? 'easeInOut' : [0.4, 0, 0.15, 1] });
  }, [t, cur, scope, animate]);

  return (
    <div ref={scope} aria-hidden className="pointer-events-none absolute left-0 top-0 z-50">
      <AnimatePresence>
        {clicking && (
          <motion.span
            initial={{ scale: 0.2, opacity: 0.55 }}
            animate={{ scale: 1.5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="absolute -left-4 -top-4 h-8 w-8 rounded-full bg-brand-500"
          />
        )}
      </AnimatePresence>
      <AnimatePresence>{children}</AnimatePresence>
      <motion.svg viewBox="0 0 24 24" className="relative -ml-1 -mt-0.5 h-6 w-6 drop-shadow-[0_2px_3px_rgba(11,31,23,0.35)]" animate={{ scale: clicking ? 0.82 : 1 }} transition={{ duration: 0.12 }} style={{ transformOrigin: '20% 10%' }}>
        <path d="M4 2.5l15 9.2-6.6 1.5 3.9 7.3-2.7 1.4-3.9-7.3L4.9 19z" fill="#0B1F17" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
      </motion.svg>
    </div>
  );
}

export const cardCls = 'rounded-[1.25rem] border border-[#e3ebe6] bg-white shadow-card';
export const btnCls = 'flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[12.5px] font-semibold';
export const primaryBtn = cn(btnCls, 'bg-brand-700 text-white');
export const outlineBtn = cn(btnCls, 'border border-dash-200 bg-white text-dash-800 shadow-card');
export const inr = (n: number) => Math.round(n).toLocaleString('en-IN');

export function StatusDot({ color, children, pulse }: { color: string; children: string; pulse?: boolean }) {
  return (
    <motion.span key={children} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium" style={{ color }}>
      <span className={cn('h-2 w-2 rounded-full', pulse && 'animate-pulse')} style={{ background: color }} />
      {children}
    </motion.span>
  );
}

export function Switch({ on }: { on?: boolean }) {
  return (
    <span className={cn('relative inline-block h-[18px] w-8 shrink-0 rounded-full transition-colors duration-200', on ? 'bg-brand-600' : 'bg-dash-300')}>
      <span className={cn('absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow transition-transform duration-200', on && 'translate-x-3.5')} />
    </span>
  );
}

/** Notifications in the app's style. `top` keeps them clear of a window whose lower part is the story. */
export function ToastStack({ items, t, lasts = 2100, top }: { items: { at: number; text: string }[]; t: number; lasts?: number; top?: boolean }) {
  return (
    <div className={cn('pointer-events-none absolute z-40 flex flex-col items-end gap-2', top ? 'right-2 top-1.5' : 'bottom-4 right-4')}>
      <AnimatePresence>
        {items
          .filter((x) => t >= x.at && t < x.at + lasts)
          .map((x) => (
            <motion.div
              key={x.text}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-lg bg-brand-700 px-4 py-3 text-[13px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(11,46,35,0.5)]"
            >
              <CircleCheck className="h-[18px] w-[18px]" />
              {x.text}
            </motion.div>
          ))}
      </AnimatePresence>
    </div>
  );
}

const rail = {
  dashboard: LayoutDashboard,
  chat: MessagesSquare,
  campaigns: Megaphone,
  templates: FileText,
  ads: Target,
  email: Mail,
  apps: Blocks,
  flows: Workflow,
  settings: Settings,
};

/**
 * A dashboard window that fits its column: icon rail with the open screen in lime, a
 * white top bar, and the mint page behind the content. Children (and a DemoCursor passed
 * as `overlay`) are positioned against the whole window.
 */
export function DashFrame({
  ref,
  active,
  title,
  sub,
  right,
  label,
  className,
  children,
  overlay,
}: {
  ref?: React.Ref<HTMLDivElement>;
  active: keyof typeof rail;
  title: string;
  sub?: string;
  right?: React.ReactNode;
  /** What the demo shows, for screen readers. */
  label: string;
  className?: string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
}) {
  return (
    <div ref={ref} role="img" aria-label={label} className="relative flex overflow-hidden rounded-[1.25rem] border border-dash-200 bg-white text-left text-[13px] text-dash-900 shadow-lift">
      <div className="hidden w-14 shrink-0 flex-col items-center gap-1.5 bg-forest pt-3 sm:flex">
        <Image src="/favicon.png" alt="" width={30} height={30} className="mb-2 rounded-lg" />
        {Object.entries(rail).map(([key, Icon]) => (
          <span key={key} className={cn('flex h-9 w-9 items-center justify-center rounded-xl', key === active ? 'bg-lime-300 text-forest shadow-[0_0_0_4px_rgba(190,242,100,0.12)]' : 'text-white/60')}>
            <Icon className="h-[17px] w-[17px]" />
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col bg-dash-50">
        <div className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-dash-200 bg-white px-4">
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-[15px] font-bold">{title}</p>
            {sub && <p className="truncate text-[11.5px] text-dash-500">{sub}</p>}
          </div>
          <div className="shrink-0">{right}</div>
        </div>
        <div className={cn('relative min-h-0 flex-1 p-3 sm:p-4', className)}>{children}</div>
      </div>
      {overlay}
    </div>
  );
}

/** One figure with its share as a bar, as on the campaign analytics screen. */
export function Figure({ label, value, caption, share, color = '#15803d', icon: Icon }: { label: string; value: string; caption?: string; share?: number; color?: string; icon?: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="min-w-0 rounded-xl border border-dash-200 bg-white p-3">
      <p className="flex items-center justify-between gap-1 text-[11.5px] font-medium text-dash-500">
        <span className="truncate">{label}</span>
        {Icon && <span className="shrink-0" style={{ color }}><Icon className="h-3.5 w-3.5" /></span>}
      </p>
      <p className="mt-0.5 font-display text-[19px] font-bold leading-7 tabular-nums">{value}</p>
      {caption && <p className="truncate text-[11px] tabular-nums text-dash-500">{caption}</p>}
      {share !== undefined && (
        <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-dash-100">
          <span className="block h-full origin-left rounded-full transition-transform duration-100 ease-linear" style={{ background: color, transform: `scaleX(${share})` }} />
        </span>
      )}
    </div>
  );
}

/** Area chart that draws in from the left as `p` goes 0→1. `id` must be unique on the page. */
export function AreaChart({ id, series, p, labels, className }: { id: string; series: { color: string; v: number[] }[]; p: number; labels: string[]; className?: string }) {
  const max = Math.max(...series.flatMap((s) => s.v)) * 1.08;
  const line = (v: number[]) => v.map((n, i) => `${i ? 'L' : 'M'}${(i / (v.length - 1)) * 300} ${100 - (n / max) * 100}`).join(' ');
  return (
    <div>
      <div className={cn('relative', className ?? 'h-28')}>
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <clipPath id={`${id}-clip`}>
              <rect x="-2" y="-5" width={p * 304} height="110" />
            </clipPath>
            {series.map((s, i) => (
              <linearGradient key={i} id={`${id}-${i}`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={s.color} stopOpacity="0.16" />
                <stop offset="1" stopColor={s.color} stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          {[0, 33, 66, 100].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#ecf2ee" vectorEffect="non-scaling-stroke" />
          ))}
          <g clipPath={`url(#${id}-clip)`}>
            {series.map((s, i) => (
              <g key={i}>
                <path d={`${line(s.v)} L300 100 L0 100Z`} fill={`url(#${id}-${i})`} />
                <path d={line(s.v)} fill="none" stroke={s.color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </g>
        </svg>
      </div>
      <div className="mt-1.5 flex justify-between text-[11px] text-dash-500">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}
