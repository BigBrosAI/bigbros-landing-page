"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, CheckCheck, Eye, FileText, Megaphone, MousePointerClick, Send, Users, X } from 'lucide-react';
import { AreaChart, DashFrame, DemoCursor, Figure, StatusDot, ToastStack, cardCls, inr, outlineBtn, primaryBtn, type Way } from '@/components/landing/dash-ui';
import { progress, useClock } from '@/components/landing/use-clock';
import { cn } from '@/lib/utils';

/*
 * The dashboard's broadcast wizard, from audience to live results.
 * Illustrative campaign: numbers are demo values, not customer data.
 */
const AUDIENCE = 4812;
const CYCLE = 15000;
const T = { segment: 1100, toTemplate: 2500, template: 3700, toApproval: 5000, approve: 7000, done: 12600 };

const way: Way[] = [
  { at: 0, on: 'count' },
  { at: T.segment - 700, on: 'segment', click: true },
  { at: T.toTemplate - 700, on: 'next', click: true },
  { at: T.template - 700, on: 'template', click: true },
  { at: T.toApproval - 700, on: 'next', click: true },
  { at: T.approve - 700, on: 'approve', click: true },
  { at: 7900, on: 'chart' },
];

const steps = ['Audience', 'Template', 'Approval', 'Results'];
const segments = [
  { name: 'Diwali shoppers', rule: 'Tag is “diwali-2026”', n: AUDIENCE },
  { name: 'Repeat buyers', rule: 'Orders is more than 2', n: 2150 },
  { name: 'All contacts', rule: 'No filters', n: 12480 },
];
const templates = [
  { name: 'new_arrivals', body: 'Fresh styles just landed.' },
  { name: 'diwali_offer', body: 'Take 20% off until Sunday.' },
  { name: 'cart_reminder', body: 'You left something behind.' },
];
const curve = [0, 0.1, 0.34, 0.62, 0.82, 0.93, 0.98, 1];

export function CampaignDemo() {
  const { ref, t, reduce } = useClock(CYCLE, CYCLE - 200);
  const step = t < T.toTemplate ? 0 : t < T.toApproval ? 1 : t < T.approve + 500 ? 2 : 3;
  const approved = t >= T.approve;
  const done = t >= T.done;

  return (
    <DashFrame
      ref={ref}
      active="campaigns"
      label="Campaigns in the BigBrosAI dashboard: a broadcast goes from audience to template, approval and live results"
      title="Diwali sale"
      sub="Broadcast campaign"
      right={
        <StatusDot color={done ? '#16a34a' : step === 3 ? '#0284c7' : step === 2 ? '#b45309' : '#5e6e66'} pulse={step === 3 && !done}>
          {done ? 'Completed' : step === 3 ? 'Sending' : step === 2 ? (approved ? 'Approved' : 'Needs approval') : 'Draft'}
        </StatusDot>
      }
      overlay={
        <>
          <ToastStack t={t} items={[{ at: T.approve + 100, text: 'Approved. Sending now' }, { at: T.done, text: 'Campaign completed' }]} />
          {!reduce && <DemoCursor way={way} t={t} />}
        </>
      }
    >
      {/* wizard progress */}
      <ol className={cn(cardCls, 'relative grid grid-cols-4 rounded-2xl px-2 pb-2.5 pt-3')}>
        <span className="absolute left-[12.5%] right-[12.5%] top-[22px] h-px bg-dash-200" />
        <span className="absolute left-[12.5%] top-[22px] h-px w-3/4 origin-left bg-brand-700 transition-transform duration-700 ease-out-expo" style={{ transform: `scaleX(${step / 3})` }} />
        {steps.map((s, i) => {
          const past = i < step || (i === 3 && done);
          return (
            <li key={s} className="relative flex flex-col items-center gap-1.5">
              <span className={cn('flex h-5 w-5 items-center justify-center rounded-full border transition-colors duration-500', past ? 'border-brand-700 bg-brand-700 text-white' : i === step ? 'border-brand-700 bg-white' : 'border-dash-200 bg-white')}>
                {past ? <Check className="h-2.5 w-2.5" strokeWidth={4} /> : i === step && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-2 w-2 rounded-full bg-brand-700" />}
              </span>
              <span className={cn('text-[11px] font-semibold transition-colors', i <= step ? 'text-brand-700' : 'text-dash-500')}>{s}</span>
            </li>
          );
        })}
      </ol>

      <div className="relative mt-3 h-[23.5rem] sm:h-[21.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={step} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14, transition: { duration: 0.14 } }} transition={{ duration: 0.28, ease: 'easeOut' }} className="absolute inset-0">
            {step === 0 && <Audience t={t} />}
            {step === 1 && <Template t={t} />}
            {step === 2 && <Approval approved={approved} />}
            {step === 3 && <Results t={t} />}
          </motion.div>
        </AnimatePresence>
        {step < 2 && (
          <div className="absolute inset-x-0 bottom-0 flex justify-between">
            <span className={outlineBtn}>Back</span>
            <span data-cur="next" className={cn(primaryBtn, 'transition-opacity', t < (step ? T.template : T.segment) && 'opacity-50')}>
              Continue <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        )}
      </div>
    </DashFrame>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors', on ? 'border-brand-700' : 'border-dash-300')}>
      <span className={cn('h-2 w-2 rounded-full bg-brand-700 transition-transform duration-200', on ? 'scale-100' : 'scale-0')} />
    </span>
  );
}

function Audience({ t }: { t: number }) {
  const picked = t >= T.segment;
  return (
    <div className="space-y-2">
      <p className="font-display text-[15px] font-bold">Select audience</p>
      {segments.map((s, i) => (
        <div key={s.name} data-cur={i ? undefined : 'segment'} className={cn('flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-200', picked && !i ? 'border-brand-200 bg-brand-50' : 'border-dash-200 bg-white')}>
          <Radio on={picked && !i} />
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-[13px] font-semibold">{s.name}</span>
            <span className="block truncate text-[11.5px] text-dash-500">{s.rule}</span>
          </span>
          <span className="text-[12px] tabular-nums text-dash-600">{inr(s.n)}</span>
        </div>
      ))}
      <div data-cur="count" className="flex items-center gap-3 rounded-xl bg-dash-100 px-3 py-2.5">
        <Users className="h-5 w-5 shrink-0 text-brand-700" />
        <span className="leading-tight">
          <span className="block text-[13px] font-bold tabular-nums">{inr(progress(t, T.segment, T.segment + 800) * AUDIENCE)} contacts match your filters</span>
          <span className="block text-[11.5px] text-dash-500">Opted-out contacts are excluded</span>
        </span>
      </div>
    </div>
  );
}

function Template({ t }: { t: number }) {
  const sel = t >= T.template ? 1 : 0;
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_1.05fr]">
      <div className="space-y-2">
        <p className="font-display text-[15px] font-bold">Choose a template</p>
        {templates.map((x, i) => (
          <div key={x.name} data-cur={i === 1 ? 'template' : undefined} className={cn('flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-colors duration-200', i === sel ? 'border-brand-200 bg-brand-50' : 'border-dash-200 bg-white', i === 2 && 'max-sm:hidden')}>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100"><FileText className="h-4 w-4" /></span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-semibold">{x.name}</span>
              <StatusDot color="#16a34a">Approved</StatusDot>
            </span>
          </div>
        ))}
      </div>
      <div className="relative h-[8.5rem] overflow-hidden rounded-2xl border border-dash-200 bg-[#eaf1ec] p-3 sm:h-[17.5rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={sel} initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} className="rounded-xl rounded-bl-none bg-white p-2.5 text-[12.5px] leading-snug text-[#111B21] shadow-card">
            {sel ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/demo/diwali-offer.svg" alt="" className="mb-2 rounded-lg max-sm:hidden" />
            ) : null}
            Hi <span className="rounded bg-brand-100 px-1 font-medium text-brand-800">{'{{name}}'}</span>, {sel ? <>our Diwali sale is live. Take <b>20% off</b> everything until Sunday 🪔</> : 'fresh styles just landed in the store.'}
            <span className="mt-2 block border-t border-dash-100 pt-2 text-center font-semibold text-[#027EB5]">Shop now</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Approval({ approved }: { approved: boolean }) {
  return (
    <div className={cn(cardCls, 'rounded-2xl p-4')}>
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Megaphone className="h-[18px] w-[18px]" /></span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block text-[14.5px] font-semibold">Diwali sale</span>
          <span className="mt-0.5 block text-[12px] text-dash-500">Arjun requested approval just now</span>
        </span>
        <StatusDot color={approved ? '#16a34a' : '#b45309'} pulse={!approved}>{approved ? 'Approved' : 'Pending'}</StatusDot>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-dash-600">
        <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {inr(AUDIENCE)} recipients</span>
        <span className="flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" /> diwali_offer</span>
        <span className="flex items-center gap-1.5"><Send className="h-3.5 w-3.5" /> Sends right away</span>
      </p>
      <p className="mt-3 rounded-lg bg-[#E7FFDB] px-3 py-2 text-[13px] leading-5">Hi {'{{name}}'}, our Diwali sale is live. Take 20% off everything until Sunday 🪔</p>
      <div className="mt-3 rounded-xl border border-brand-200 bg-brand-50 p-3">
        <p className="text-[12px] leading-snug text-dash-700">This starts sending now to {inr(AUDIENCE)} recipients. Messages are charged to your wallet.</p>
        <div className="mt-2.5 flex gap-2">
          <motion.span data-cur="approve" animate={{ scale: approved ? 0.96 : 1 }} className={primaryBtn}><Check className="h-3.5 w-3.5" /> Approve &amp; send</motion.span>
          <span className={outlineBtn}><X className="h-3.5 w-3.5" /> Reject</span>
        </div>
      </div>
    </div>
  );
}

function Results({ t }: { t: number }) {
  const at = (from: number, share: number) => progress(t, from, T.done - 800 + (from - 7600) / 2) * share;
  const rows = [
    { label: 'Sent', share: at(7600, 1), color: '#0284c7', icon: Send, of: 'of audience' },
    { label: 'Delivered', share: at(8000, 0.97), color: '#15803d', icon: CheckCheck, of: 'delivery rate' },
    { label: 'Read', share: at(8600, 0.78), color: '#7c3aed', icon: Eye, of: 'read rate' },
    { label: 'Clicked', share: at(9200, 0.24), color: '#d97706', icon: MousePointerClick, of: 'click rate' },
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5">
        {rows.map((r) => (
          <Figure key={r.label} label={r.label} value={inr(r.share * AUDIENCE)} caption={`${Math.round(r.share * 100)}% ${r.of}`} share={r.share} color={r.color} icon={r.icon} />
        ))}
      </div>
      <div data-cur="chart" className={cn(cardCls, 'rounded-2xl p-4')}>
        <p className="mb-3 flex items-center justify-between">
          <span className="font-display text-[14px] font-bold">Message overview</span>
          <span className="flex gap-3 text-[11.5px] text-dash-500 max-sm:hidden">
            {rows.slice(0, 3).map((r) => (
              <span key={r.label} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: r.color }} />{r.label}</span>
            ))}
          </span>
        </p>
        <AreaChart
          id="campaign-demo"
          className="h-14 sm:h-32"
          p={progress(t, 7700, T.done - 300)}
          labels={['10:00', '10:05', '10:10', '10:15']}
          series={[
            { color: '#0284c7', v: curve },
            { color: '#15803d', v: curve.map((_, i) => 0.97 * (curve[i - 1] ?? 0)) },
            { color: '#7c3aed', v: curve.map((_, i) => 0.78 * (curve[i - 2] ?? 0)) },
          ]}
        />
      </div>
    </div>
  );
}
