"use client";

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Blocks,
  Bot,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  FileText,
  GitBranch,
  Headphones,
  HelpCircle,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutGrid,
  List,
  Lock,
  MapPin,
  Maximize2,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  Minus,
  MousePointerClick,
  Pencil,
  Plus,
  Redo2,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Undo2,
  Users,
  Wallet,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import { CLICK, DemoCursor, StatusDot, Switch, ToastStack, btnCls, cardCls, inr, outlineBtn, primaryBtn, useFitScale, type Way } from '@/components/landing/dash-ui';
import { AssignButton, ChatAvatar, ChatBubble, ChatComposer, ChatHeader, ChatListHeader, ChatRow, ChatThread, DateSeparator } from '@/components/landing/live-chat-ui';
import { progress, useClock } from '@/components/landing/use-clock';
import { cn } from '@/lib/utils';

/*
 * Animated replica of the BigBrosAI dashboard. Layout, colours and type follow the
 * real app (frontend-main-v2): forest icon rail with a lime active item, 56px header
 * with plan badge, quality rating and wallet, pill buttons and mint neutrals (`dash`).
 * Drawn on a fixed 1120×680 canvas and scaled to fit, so avoid framer `layout` props in
 * here: they measure the scaled size. All names and numbers are demo data.
 */

const W = 1120;
const H = 680;
const CHROME = 40;
const HEADER = 56;
const SIDEBAR = 76;
const NAV_ITEM = 57;

const nav = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Live Chat', icon: MessagesSquare },
  { label: 'Contacts', icon: Users },
  { label: 'Campaigns', icon: Megaphone },
  { label: 'Templates', icon: FileText },
  { label: 'Apps', icon: Blocks },
  { label: 'WA Pay', icon: CreditCard },
  { label: 'Flows', icon: Workflow },
  { label: 'Settings', icon: Settings },
];

const CHAT = { open: 1000, menu: 2200, pick: 3200, assign: 4200, type: 5250, typeEnd: 7300, send: 7850, thanks: 9600 };

const flowWay: Way[] = [
  { at: 0, on: 'canvas' },
  { at: 300, on: 'search', click: true },
  { at: 1500, on: 'pay-block', click: true },
  { at: 2350, on: 'drop', click: true, dur: 800 },
  { at: 3800, on: 'toggle', click: true },
  { at: 5000, on: 'save', click: true },
];

const scenes: { key: string; title: string; path: string; nav: number; ms: number; way: Way[] }[] = [
  {
    key: 'dashboard', title: 'Dashboard', path: 'dashboard', nav: 0, ms: 8200,
    way: [
      { at: 0, on: 'chart-a' },
      { at: 1700, on: 'chart-b', dur: 1900 },
      { at: 4000, on: 'recent' },
    ],
  },
  {
    key: 'chat', title: 'Live Chat', path: 'live-chat', nav: 1, ms: 12000,
    way: [
      { at: CHAT.open - CLICK, on: 'chat-row', click: true },
      { at: CHAT.menu - CLICK, on: 'assign', click: true },
      { at: CHAT.pick - CLICK, on: 'agent', click: true },
      { at: CHAT.assign - CLICK, on: 'confirm', click: true },
      { at: CHAT.type - CLICK, on: 'input', click: true },
      { at: CHAT.send - CLICK, on: 'send', click: true },
    ],
  },
  {
    key: 'campaigns', title: 'Campaigns', path: 'campaigns', nav: 3, ms: 8200,
    way: [
      { at: 0, on: 'create' },
      { at: 1200, on: 'send-now', click: true },
      { at: 2900, on: 'sends' },
    ],
  },
  {
    key: 'templates', title: 'Templates', path: 'templates', nav: 4, ms: 8200,
    way: [
      { at: 0, on: 'new-template' },
      { at: 2300, on: 'template-row', click: true },
      { at: 4000, on: 'preview' },
    ],
  },
  { key: 'flows', title: 'Flows', path: 'flows', nav: 7, ms: 7800, way: flowWay },
];
const starts = scenes.map((_, i) => scenes.slice(0, i).reduce((sum, s) => sum + s.ms, 0));
const LOOP = starts[starts.length - 1] + scenes[scenes.length - 1].ms;
/** The pointer leaves for the next screen this long before a scene ends. */
const LEAVE = 1300;

export function DashboardShowcase() {
  const { ref, t, reduce } = useClock(LOOP, starts[1] + CHAT.thanks + 900, 50);
  const [offset, setOffset] = useState(0);
  const eff = (((t + offset) % LOOP) + LOOP) % LOOP;
  const sceneIdx = starts.findLastIndex((s) => eff >= s);
  const scene = scenes[sceneIdx];
  const local = eff - starts[sceneIdx];
  const next = scenes[(sceneIdx + 1) % scenes.length];
  const { box, scale } = useFitScale(W);

  const way: Way[] = [...scene.way, { at: scene.ms - LEAVE, on: `nav-${next.nav}`, click: true }];
  const activeNav = local >= scene.ms - LEAVE + CLICK ? next.nav : scene.nav;
  const jump = (i: number) => setOffset((o) => o + (starts[i] - eff));

  return (
    <div ref={ref}>
      <div className="no-scrollbar mx-auto mb-5 flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-border bg-card p-1.5 shadow-sm sm:w-fit">
        {scenes.map((s, i) => (
          <button
            key={s.key}
            type="button"
            onClick={() => jump(i)}
            aria-pressed={i === sceneIdx}
            className={cn('relative shrink-0 overflow-hidden rounded-full px-4 py-2 text-[13.5px] font-semibold transition-colors', i === sceneIdx ? 'text-white' : 'text-ink-600 hover:text-foreground')}
          >
            {i === sceneIdx && (
              <>
                <motion.span layoutId="dash-tab" className="absolute inset-0 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-lime-300" style={{ transform: `scaleX(${local / scene.ms})` }} />
              </>
            )}
            <span className="relative">{s.title}</span>
          </button>
        ))}
      </div>

      <div ref={box} role="img" aria-label="Demo of the BigBrosAI dashboard" className="frame-shine relative mx-auto w-full max-w-[1120px] rounded-[18px]" style={{ height: H * scale }}>
        <div
          className="absolute left-0 top-0 origin-top-left overflow-hidden rounded-[18px] border border-black/10 bg-white text-left text-[13px] text-dash-900 shadow-[0_50px_100px_-40px_rgba(11,46,35,0.45),0_20px_40px_-20px_rgba(0,0,0,0.2)]"
          style={{ width: W, height: H, transform: `scale(${scale})` }}
        >
          {/* browser chrome */}
          <div className="flex items-center gap-3 border-b border-black/5 bg-dash-100 px-4" style={{ height: CHROME }}>
            <span className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
            </span>
            <div className="mx-auto flex h-7 w-[440px] items-center justify-center gap-1.5 rounded-full bg-white text-[12px] text-dash-600">
              <Lock className="h-3 w-3" /> dashboard.bigbrosai.com/pt/hearth-and-loom/{scene.path}
            </div>
          </div>

          <div className="flex" style={{ height: H - CHROME }}>
            <aside className="flex shrink-0 flex-col items-center bg-forest" style={{ width: SIDEBAR }}>
              <span className="flex h-[54px] w-full shrink-0 items-center justify-center">
                <Image src="/favicon.png" alt="" width={34} height={34} className="rounded-[9px]" />
              </span>
              <div className="relative">
                {/* one highlight that slides to the open screen */}
                <motion.span
                  className="absolute left-1/2 top-1 -ml-[18px] h-9 w-9 rounded-xl bg-lime-300 shadow-[0_0_0_4px_rgba(190,242,100,0.12)]"
                  initial={false}
                  animate={{ y: activeNav * NAV_ITEM }}
                  transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                />
                {nav.map((n, i) => (
                  <div key={n.label} className="relative flex flex-col items-center gap-1 pt-1" style={{ height: NAV_ITEM }}>
                    <span data-cur={`nav-${i}`} className={cn('relative flex h-9 w-9 items-center justify-center transition-colors duration-200', i === activeNav ? 'text-forest' : 'text-white/60')}>
                      <n.icon className="h-[18px] w-[18px]" />
                      {n.label === 'Live Chat' && <span className="absolute right-0.5 top-1 h-2.5 w-2.5 rounded-full bg-brand-500 ring-2 ring-forest" />}
                    </span>
                    <span className={cn('text-[10px] leading-none', i === activeNav ? 'font-semibold text-white' : 'font-medium text-white/55')}>{n.label}</span>
                  </div>
                ))}
              </div>
              <div className="mt-auto flex w-full flex-col items-center gap-1 border-t border-white/10 pb-3 pt-2.5 text-white/60">
                <LayoutGrid className="h-[18px] w-[18px]" />
                <span className="text-[10px] font-medium leading-none">Projects</span>
              </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col bg-dash-50">
              <header className="flex shrink-0 items-center border-b border-dash-200 bg-white pl-5" style={{ height: HEADER }}>
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="flex items-center gap-2.5">
                    <p className="truncate font-display text-base font-semibold text-dash-900">Hearth &amp; Loom</p>
                    <span className="flex items-center gap-1 rounded-full bg-forest px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.12em] text-lime-300">
                      PRO <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <p className="truncate text-xs text-dash-500">WhatsApp Business API Dashboard</p>
                </div>
                <div className="flex h-full items-center gap-2.5 border-x border-dash-100 px-4">
                  <span className="text-[11.5px] font-semibold text-dash-600">QUALITY RATING:</span>
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-brand-700">EXCELLENT</span>
                </div>
                <div className="flex items-center gap-3 px-4">
                  <span className="flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1.5 text-[12.5px] font-semibold tabular-nums text-brand-700">
                    <Wallet className="h-4 w-4" /> Funds: ₹2,450.00
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-700 text-[12px] font-semibold text-white">PS</span>
                </div>
              </header>

              <div className="relative min-h-0 flex-1 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={scene.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22, ease: 'easeOut' }} className="absolute inset-0">
                    {scene.key === 'dashboard' && <DashboardScreen t={local} />}
                    {scene.key === 'chat' && <ChatScreen t={local} />}
                    {scene.key === 'campaigns' && <CampaignsScreen t={local} />}
                    {scene.key === 'templates' && <TemplatesScreen t={local} />}
                    {scene.key === 'flows' && <FlowsScreen t={local} />}
                  </motion.div>
                </AnimatePresence>
                <Toasts scene={scene.key} t={local} />
              </div>
            </div>
          </div>

          {!reduce && (
            <DemoCursor way={way} t={local}>
              {scene.key === 'flows' && isDragging(local) && <DragGhost key="ghost" />}
            </DemoCursor>
          )}
        </div>
      </div>
    </div>
  );
}

const toasts: Record<string, { at: number; text: string }[]> = {
  chat: [{ at: CHAT.assign + 120, text: 'Chat assigned to Priya Shah' }],
  campaigns: [
    { at: 2050, text: 'Campaign started' },
    { at: 5700, text: 'Campaign “Diwali sale” completed' },
  ],
  templates: [{ at: 1300, text: 'diwali_offer approved by WhatsApp' }],
  flows: [
    { at: 4600, text: 'Flow is live' },
    { at: 6250, text: 'Flow saved' },
  ],
};

function Toasts({ scene, t }: { scene: string; t: number }) {
  return <ToastStack items={toasts[scene] ?? []} t={t} />;
}

/* ---------- Dashboard ---------- */

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const series = [
  { key: 'Sent', color: '#0284c7', v: [820, 1240, 980, 1460, 1710, 1380, 1920] },
  { key: 'Delivered', color: '#15803d', v: [760, 1180, 900, 1390, 1610, 1290, 1820] },
];
const totals = series.map((s) => s.v.reduce((a, b) => a + b, 0));

function DashboardScreen({ t }: { t: number }) {
  const p = progress(t, 250, 1500);
  const scrolled = t >= 4000;
  const cw = 660;
  const ch = 150;
  const px = (i: number) => (i / 6) * cw;
  const py = (v: number) => ch - (v / 2000) * ch;
  const line = (v: number[]) => v.map((n, i) => `${i ? 'L' : 'M'}${px(i)} ${py(n)}`).join(' ');
  const along = progress(t, 1700, 3600);
  // smoothstep, to keep pace with the pointer's own easing
  const hover = t >= 700 && t < 4000 ? Math.round(along * along * (3 - 2 * along) * 6) : -1;
  const done = t >= 5800;
  const sent = done ? 4812 : 2600 + progress(t, 0, 5800) * 2212;
  const campaigns = [
    { name: 'Diwali sale', status: done ? 'Completed' : 'Running', n: [sent, sent * 0.95, sent * 0.71] },
    { name: 'Cart reminder', status: 'Running', n: [826, 801, 640] },
    { name: 'Order updates', status: 'Completed', n: [3410, 3362, 2951] },
  ];
  const tpl = [
    { label: 'Approved', n: 18, color: '#15803d' },
    { label: 'Waiting for WhatsApp', n: 3, color: '#f59e0b' },
    { label: 'Rejected', n: 1, color: '#d92d20' },
    { label: 'Paused', n: 1, color: '#94a39b' },
  ];
  const all = tpl.reduce((a, b) => a + b.n, 0);
  const grow = scrolled ? progress(t, 4200, 5300) : 0;

  return (
    <div className="space-y-4 p-5 transition-transform duration-1000 ease-[cubic-bezier(0.45,0,0.15,1)]" style={{ transform: scrolled ? `translateY(calc(${H - CHROME - HEADER}px - 100%))` : 'translateY(0px)' }}>
      <div className="relative flex h-[148px] items-center overflow-hidden rounded-3xl border border-brand-100 bg-[linear-gradient(110deg,#f0fdf4,#e6f7ec_60%,#dcfce7)] px-7">
        <div className="relative z-10">
          <p className="flex items-center gap-1 text-[12.5px] font-semibold text-brand-800">
            Hearth &amp; Loom <BadgeCheck className="h-4 w-4 fill-brand-600 text-white" />
          </p>
          <p className="mt-0.5 font-display text-[23px] font-extrabold tracking-tight text-dash-900">Good morning, Priya</p>
          <p className="text-[13px] text-dash-600">Send a campaign, reply to customers, and keep an eye on delivery from here.</p>
          <div className="mt-2.5 flex gap-2">
            <span className={cn(primaryBtn, 'h-8')}><Megaphone className="h-3.5 w-3.5" /> New campaign</span>
            <span className={cn(outlineBtn, 'h-8')}><Plus className="h-3.5 w-3.5" /> New template</span>
          </div>
        </div>
        <Image src="/scenes/welcome.webp" alt="" width={320} height={214} className="absolute bottom-0 right-6 h-[146px] w-auto mix-blend-multiply" />
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Campaigns', value: inr(p * 12), sub: 'In this project', icon: Megaphone },
          { label: 'Approved templates', value: inr(p * 18), sub: 'Ready to send', icon: FileText },
          { label: 'Daily limit', value: `${inr(p * 10)}K`, sub: 'Customers per 24 hours', icon: Users },
          { label: 'Number quality', value: 'Green', sub: 'Rated by WhatsApp', icon: ShieldCheck },
        ].map((s) => (
          <div key={s.label} className={cn(cardCls, 'flex items-center gap-3 px-4 py-3')}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><s.icon className="h-[18px] w-[18px]" /></span>
            <span className="min-w-0">
              <span className="block truncate text-[12px] text-dash-500">{s.label}</span>
              <span className="block font-display text-[19px] font-bold leading-6 tabular-nums">{s.value}</span>
              <span className="block truncate text-[11.5px] text-dash-500">{s.sub}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1fr_270px] gap-4">
        <div className={cn(cardCls, 'p-5')}>
          <div className="flex items-start justify-between">
            <div>
              <p className="font-display text-[15px] font-bold">Messages</p>
              <p className="text-[12.5px] text-dash-500">Sent and delivered each day</p>
            </div>
            <span className={cn(outlineBtn, 'h-8')}><CalendarDays className="h-3.5 w-3.5" /> Last 7 days <ChevronDown className="h-3 w-3" /></span>
          </div>
          <div className="mb-3 mt-2 flex gap-7">
            {series.map((s, i) => (
              <span key={s.key}>
                <span className="flex items-center gap-1.5 text-[12px] text-dash-500"><span className="h-2 w-2 rounded-full" style={{ background: s.color }} />{s.key}</span>
                <span className="font-display text-[19px] font-bold tabular-nums">{inr(totals[i] * p)}</span>
              </span>
            ))}
            <span>
              <span className="block text-[12px] text-dash-500">Delivery rate</span>
              <span className="font-display text-[19px] font-bold tabular-nums">{((totals[1] / totals[0]) * 100 * p).toFixed(1)}%</span>
            </span>
          </div>
          <div className="relative">
            <svg viewBox={`0 0 ${cw} ${ch + 22}`} className="block w-full overflow-visible">
              <defs>
                <clipPath id="dash-reveal"><motion.rect x="-6" y="-10" height={ch + 20} initial={false} animate={{ width: p * (cw + 12) }} transition={{ duration: 0.08, ease: 'linear' }} /></clipPath>
                {series.map((s) => (
                  <linearGradient key={s.key} id={`dash-${s.key}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={s.color} stopOpacity="0.18" /><stop offset="1" stopColor={s.color} stopOpacity="0" /></linearGradient>
                ))}
              </defs>
              {[0, 1, 2, 3].map((g) => <line key={g} x1="0" x2={cw} y1={(g * ch) / 3} y2={(g * ch) / 3} stroke="#ecf2ee" />)}
              {days.map((d, i) => <text key={d} x={px(i)} y={ch + 18} fontSize="11" fill="#5e6e66" textAnchor={i === 0 ? 'start' : i === 6 ? 'end' : 'middle'}>{d}</text>)}
              <g clipPath="url(#dash-reveal)">
                {series.map((s) => (
                  <g key={s.key}>
                    <path d={`${line(s.v)} L${cw} ${ch} L0 ${ch}Z`} fill={`url(#dash-${s.key})`} />
                    <path d={line(s.v)} fill="none" stroke={s.color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
                  </g>
                ))}
              </g>
              {hover >= 0 && (
                <g>
                  <motion.line initial={false} animate={{ x1: px(hover), x2: px(hover) }} transition={{ duration: 0.15 }} y1="0" y2={ch} stroke="#c5d0c9" strokeDasharray="3 3" />
                  {series.map((s) => <motion.circle key={s.key} initial={false} animate={{ cx: px(hover), cy: py(s.v[hover]) }} transition={{ duration: 0.15 }} r="4" fill="#fff" stroke={s.color} strokeWidth="2" />)}
                </g>
              )}
            </svg>
            <span data-cur="chart-a" className="absolute left-0 top-[62%] h-px w-px" />
            <span data-cur="chart-b" className="absolute right-0 top-[62%] h-px w-px" />
            {hover >= 0 && (
              <motion.div
                className="absolute left-0 top-0 w-[128px] rounded-xl border border-dash-200 bg-white px-3 py-2 text-[11.5px] shadow-lift"
                initial={false}
                animate={{ x: Math.min(px(hover) + 14, cw - 150) }}
                transition={{ duration: 0.18 }}
              >
                <p className="font-semibold">{days[hover]}</p>
                {series.map((s) => (
                  <p key={s.key} className="flex items-center gap-1.5 text-dash-600">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.color }} />{s.key}
                    <b className="ml-auto font-semibold tabular-nums text-dash-900">{inr(s.v[hover])}</b>
                  </p>
                ))}
              </motion.div>
            )}
          </div>
        </div>
        <div className={cn(cardCls, 'flex flex-col p-5')}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Wallet className="h-[18px] w-[18px]" /></span>
          <p className="mt-3 font-display text-[15px] font-bold">Wallet balance</p>
          <p className="text-[12.5px] text-dash-500">Pays for your messages</p>
          <p className="mt-3 font-display text-[26px] font-bold tabular-nums tracking-tight">₹2,450.00</p>
          <div className="mt-auto flex gap-2">
            <span className={cn(primaryBtn, 'flex-1 justify-center')}><Plus className="h-3.5 w-3.5" /> Add funds</span>
            <span className={cn(outlineBtn, 'flex-1 justify-center')}>History</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_400px] gap-4">
        <div className={cn(cardCls, 'overflow-hidden')}>
          <div className="flex items-center justify-between px-5 pb-3 pt-4">
            <span>
              <span className="block font-display text-[15px] font-bold">Recent campaigns</span>
              <span className="block text-[12.5px] text-dash-500">How your last sends are doing</span>
            </span>
            <span className="text-[12.5px] font-semibold text-brand-700">View all</span>
          </div>
          {campaigns.map((c, i) => (
            <div key={c.name} data-cur={i ? undefined : 'recent'} className="flex items-center gap-3 border-t border-dash-100 px-5 py-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Megaphone className="h-4 w-4" /></span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold">{c.name}</span>
                <StatusDot color={c.status === 'Running' ? '#0284c7' : '#16a34a'} pulse={c.status === 'Running'}>{c.status}</StatusDot>
              </span>
              {['Sent', 'Delivered', 'Read'].map((k, j) => (
                <span key={k} className="w-[62px] text-right">
                  <span className="block text-[13px] font-semibold tabular-nums">{inr(c.n[j])}</span>
                  <span className="text-[11px] text-dash-500">{k}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={cn(cardCls, 'p-5 pt-4')}>
          <p className="font-display text-[15px] font-bold">Message templates</p>
          <p className="text-[12.5px] text-dash-500">What WhatsApp has approved</p>
          <div className="mt-3 flex items-center gap-5">
            <svg viewBox="0 0 42 42" className="h-[118px] w-[118px] shrink-0">
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#ecf2ee" strokeWidth="5" />
              <g transform="rotate(-90 21 21)">
                {tpl.map((s, i) => {
                  const len = (s.n / all) * 100 * grow;
                  const from = tpl.slice(0, i).reduce((a, b) => a + (b.n / all) * 100, 0);
                  return <circle key={s.label} cx="21" cy="21" r="15.9" fill="none" stroke={s.color} strokeWidth="5" pathLength={100} strokeDasharray={`${len} ${100 - len}`} strokeDashoffset={-from * grow} className="transition-all duration-100 ease-linear" />;
                })}
              </g>
              <text x="21" y="23.6" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0b1f17">{inr(all * grow)}</text>
            </svg>
            <div className="min-w-0 flex-1">
              {tpl.map((s) => (
                <p key={s.label} className="flex items-center gap-2 py-1 text-[12.5px] text-dash-600">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  <span className="flex-1 truncate">{s.label}</span>
                  <b className="font-semibold tabular-nums text-dash-900">{s.n}</b>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Live chat ---------- */

const CUSTOMER = { name: 'Ayesha Khan', phone: '+91 98•••• 2231', tint: 0 };
const QUESTION = 'Hi, where is my order #2231? It was supposed to arrive yesterday.';
const REPLY = 'Hi Ayesha! Your order is out for delivery and will reach you by 6 pm today 🚚';
const THANKS = 'Perfect, thank you so much!';
const team = [
  { name: 'Priya Shah', you: true, role: 'Admin', email: 'priya@hearthloom.example' },
  { name: 'Arjun Mehta', role: 'Agent', email: 'arjun@hearthloom.example' },
  { name: 'Meera Nair', role: 'Agent', email: 'meera@hearthloom.example' },
];

function ChatScreen({ t }: { t: number }) {
  const open = t >= CHAT.open;
  const menu = t >= CHAT.menu && t < CHAT.assign + 60;
  const picked = t >= CHAT.pick;
  const assigned = t >= CHAT.assign;
  const sent = t >= CHAT.send;
  const thanked = t >= CHAT.thanks;
  const typed = t >= CHAT.type && !sent ? REPLY.slice(0, Math.floor(progress(t, CHAT.type + 150, CHAT.typeEnd) * REPLY.length)) : '';
  const tick = t >= CHAT.send + 1000 ? 'read' : t >= CHAT.send + 450 ? 'delivered' : 'sent';
  const who = open ? CUSTOMER : { name: 'Imran Shaikh', phone: '+91 99•••• 7362', tint: 2 };
  const rows: React.ComponentProps<typeof ChatRow>[] = [
    { name: CUSTOMER.name, tint: 0, time: thanked ? '10:27' : sent ? '10:26' : '10:24', text: thanked ? THANKS : sent ? REPLY : 'Hi, where is my order #2231?', unread: open ? 0 : 1, owner: assigned ? 'You' : undefined },
    { name: 'Sana Mirza', tint: 1, time: '10:19', text: 'Do you ship to Pune?', unread: 1 },
    { name: 'Imran Shaikh', tint: 2, time: '09:58', text: 'Okay, thank you', owner: 'You' },
    { name: 'Neha Patil', tint: 3, time: '09:41', text: 'Is cash on delivery available?', owner: 'Assigned' },
    { name: 'Vikram Rao', tint: 4, time: 'Yesterday', text: 'Thanks for the quick help!', owner: 'Assigned' },
    { name: 'Ananya Iyer', tint: 5, time: 'Yesterday', text: 'Can I exchange the size?', owner: 'You' },
  ];
  const activity = [
    ...(sent ? [{ text: 'Priya replied', time: '10:26' }] : []),
    ...(assigned ? [{ text: 'Assigned to Priya Shah', time: '10:25' }] : []),
    { text: open ? 'Chat started' : 'Chat resolved', time: open ? '10:24' : '09:58' },
  ];

  return (
    <div className="grid h-full grid-cols-[308px_minmax(0,1fr)_252px] bg-white">
      <div className="flex min-h-0 flex-col border-r border-dash-200">
        <ChatListHeader filters />
        <div className="min-h-0 flex-1 overflow-hidden p-2">
          {rows.map((r, i) => (
            <div key={r.name} data-cur={i ? undefined : 'chat-row'}>
              <ChatRow {...r} selected={r.name === who.name} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col">
        <ChatHeader {...who}>
          <span data-cur="assign"><AssignButton to={!open || assigned ? 'you' : undefined} open={menu} /></span>
          <AnimatePresence>{menu && <AssignMenu key="menu" picked={picked} />}</AnimatePresence>
        </ChatHeader>
        <ChatThread>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={who.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }} transition={{ duration: 0.25 }} className="flex flex-col">
              <DateSeparator>Today</DateSeparator>
              {open ? (
                <>
                  <ChatBubble still time="10:24">{QUESTION}</ChatBubble>
                  {sent && <ChatBubble me time="10:26" tick={tick} sentBy="Priya Shah">{REPLY}</ChatBubble>}
                  {thanked && <ChatBubble time="10:27">{THANKS}</ChatBubble>}
                </>
              ) : (
                <>
                  <ChatBubble still time="09:52">Payment failed but the money got deducted</ChatBubble>
                  <ChatBubble still me time="09:55" tick="read" sentBy="Priya Shah">Sorry Imran! It refunds automatically within 24 hours. I’ve flagged it for you.</ChatBubble>
                  <ChatBubble still time="09:58">Okay, thank you</ChatBubble>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </ChatThread>
        <ChatComposer typed={typed} focused={t >= CHAT.type && !sent} sending={t >= CHAT.send - 100 && t < CHAT.send + 120} />
      </div>

      <div className="flex min-h-0 flex-col overflow-hidden border-l border-dash-200">
        <div className="flex h-[60px] shrink-0 items-center border-b border-dash-200 px-4 font-display text-[15px] font-bold">Contact details</div>
        <div className="space-y-4 p-4">
          <div className="flex items-center gap-3">
            <ChatAvatar name={who.name} tint={who.tint} size={50} />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[14.5px] font-bold">{who.name}</span>
              <span className="mt-1 block text-[12.5px] text-dash-500">{who.phone}</span>
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-dash-50 px-3 py-2.5 text-[12.5px] font-medium text-dash-700">
            Accepts marketing <Switch on />
          </div>
          <dl className="space-y-2.5 text-[12.5px]">
            {[
              ['Country', 'India'],
              ['WhatsApp', 'Verified'],
              ['Journey', open ? 'Repeat buyer' : 'New customer'],
              ['Source', open ? 'Instagram ad' : 'Website'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between"><dt className="text-dash-500">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          <div>
            <p className="mb-2 text-[12.5px] font-semibold">Tags</p>
            <div className="flex flex-wrap gap-1.5">
              {(open ? ['VIP', 'Pune', 'Kurtas'] : ['Refund']).map((x) => <span key={x} className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11.5px] font-medium text-brand-800 ring-1 ring-inset ring-brand-100">{x}</span>)}
            </div>
          </div>
          <div>
            <p className="mb-2 text-[12.5px] font-semibold">Activity</p>
            <AnimatePresence initial={false}>
              {activity.map((a) => (
                <motion.div key={a.text} initial={{ height: 0, opacity: 0 }} animate={{ height: 38, opacity: 1 }} exit={{ height: 0, opacity: 0, transition: { duration: 0 } }} transition={{ type: 'spring', stiffness: 320, damping: 32 }} className="relative overflow-hidden pl-4 text-[12px] leading-4">
                  <span className="absolute bottom-0 left-[3px] top-1 w-px bg-dash-200" />
                  <span className="absolute left-0 top-1 h-[7px] w-[7px] rounded-full bg-brand-500" />
                  <span className="block font-medium">{a.text}</span>
                  <span className="block text-[11px] text-dash-500">{a.time}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssignMenu({ picked }: { picked: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: -6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }}
      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
      style={{ transformOrigin: '90% 0%' }}
      className="absolute right-3 top-[52px] z-30 w-[272px] rounded-2xl border border-dash-200 bg-white p-3 shadow-[0_20px_44px_-12px_rgba(11,31,23,0.28)]"
    >
      <p className="px-1 pb-2 text-[13px] font-semibold">Assign chat to</p>
      {team.map((m, i) => {
        const on = picked && i === 0;
        return (
          <div key={m.name} data-cur={i ? undefined : 'agent'} className={cn('flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors', on && 'bg-brand-50')}>
            <span className={cn('flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors', on ? 'border-brand-700' : 'border-dash-300')}>
              <span className={cn('h-2 w-2 rounded-full bg-brand-700 transition-transform duration-200', on ? 'scale-100' : 'scale-0')} />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[13px] font-semibold">{m.name} {m.you && <span className="font-normal text-dash-500">(you)</span>}</span>
              <span className="mt-0.5 block truncate text-[11px] text-dash-500">{m.role} · {m.email}</span>
            </span>
          </div>
        );
      })}
      <div className="mt-2 flex items-center gap-2 rounded-xl border border-dash-200 px-2.5 py-2 text-[12px] text-dash-700">
        <span className="flex h-4 w-4 items-center justify-center rounded bg-brand-700 text-white"><Check className="h-3 w-3" /></span> Share earlier messages
      </div>
      <span data-cur="confirm" className={cn(primaryBtn, 'mt-2.5 justify-center transition-opacity', !picked && 'opacity-50')}>Assign</span>
    </motion.div>
  );
}

/* ---------- Campaigns ---------- */

function CampaignsScreen({ t }: { t: number }) {
  const started = t >= 1200 + CLICK;
  const run = progress(t, 2200, 5700);
  const done = t >= 5700;
  const color: Record<string, string> = { Completed: '#16a34a', Running: '#0284c7', Scheduled: '#b45309' };
  const rows = [
    { name: 'Diwali sale', type: 'Broadcast', created: '20 Nov, 10:05', audience: 4812, status: done ? 'Completed' : started ? 'Running' : 'Scheduled', sends: run * 4812, live: true },
    { name: 'Cart reminder', type: 'API', created: '20 Nov, 08:30', audience: 1290, status: 'Running', sends: 826 },
    { name: 'New arrivals', type: 'CSV', created: '19 Nov, 18:12', audience: 8200, status: 'Scheduled', sends: 0 },
    { name: 'Order updates', type: 'API', created: '19 Nov, 09:00', audience: 3410, status: 'Completed', sends: 3410 },
  ];
  return (
    <div className="flex h-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="flex items-center gap-2.5 font-display text-[22px] font-bold tracking-tight">
            Campaigns <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 font-sans text-[11.5px] font-semibold tracking-normal text-brand-800">12 total</span>
          </p>
          <p className="text-[13px] text-dash-500">Create, schedule, monitor, and resume WhatsApp campaigns from one workspace.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-dash-200 bg-white text-dash-600"><RefreshCw className="h-4 w-4" /></span>
          <span data-cur="create" className={primaryBtn}><Plus className="h-3.5 w-3.5" /> Create Campaign</span>
        </div>
      </div>
      <div className="mb-4 grid grid-cols-3 gap-4">
        {[
          { title: 'Connect WhatsApp', sub: 'WABA connected and ready', icon: CheckCircle2 },
          { title: 'Approve Templates', sub: 'Create message templates', icon: FileText },
          { title: 'Import Contacts', sub: 'Prepare audiences before sending', icon: Users },
        ].map((s) => (
          <div key={s.title} className="flex items-center gap-3 rounded-2xl border border-dash-200 bg-white px-4 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><s.icon className="h-[18px] w-[18px]" /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold">{s.title}</span>
              <span className="block truncate text-[12px] text-dash-500">{s.sub}</span>
            </span>
            <ChevronRight className="h-4 w-4 text-dash-400" />
          </div>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-dash-200 bg-white">
        <div className="flex items-center justify-between border-b border-dash-200 px-4 py-3 text-[12.5px] font-semibold">
          <div className="flex gap-1">
            {['All', 'Scheduled', 'Cancelled'].map((x, i) => <span key={x} className={cn('rounded-full px-3 py-1.5', i ? 'text-dash-600' : 'bg-brand-50 text-brand-700')}>{x}</span>)}
          </div>
          <div className="flex h-9 w-60 items-center gap-2 rounded-full bg-dash-100 px-3.5 font-normal text-dash-500"><Search className="h-4 w-4" /> Search campaigns</div>
        </div>
        <div className="grid grid-cols-[2.3fr_1fr_1.2fr_1.7fr_1.2fr_0.9fr_20px] items-center gap-3 border-b border-dash-200 bg-dash-50 px-5 py-2.5 text-[12px] font-semibold text-dash-500">
          <span>Campaign</span><span>Type</span><span>Created</span><span>Sends</span><span>Status</span><span className="text-right">Audience</span><span />
        </div>
        {rows.map((r) => (
          <div key={r.name} className="relative grid grid-cols-[2.3fr_1fr_1.2fr_1.7fr_1.2fr_0.9fr_20px] items-center gap-3 border-b border-dash-100 px-5 py-3">
            {r.live && <span className={cn('absolute inset-0 bg-brand-50/70 transition-opacity duration-500', started && !done ? 'opacity-100' : 'opacity-0')} />}
            <span className="relative flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100"><Megaphone className="h-4 w-4" /></span>
              <span className="leading-tight">
                <span className="block text-[13.5px] font-semibold">{r.name}</span>
                <span className="mt-0.5 block text-[11.5px] text-dash-500">Open analytics</span>
              </span>
            </span>
            <span className="relative"><span className="rounded-full bg-dash-100 px-2.5 py-1 text-[11.5px] font-medium text-dash-700">{r.type}</span></span>
            <span className="relative text-[12.5px] text-dash-600">{r.created}</span>
            <span className="relative" data-cur={r.live ? 'sends' : undefined}>
              <span className="text-[13px] font-semibold tabular-nums">{inr(r.sends)}</span>
              <span className="mt-1 block h-1.5 w-28 overflow-hidden rounded-full bg-dash-100">
                <span className="block h-full origin-left rounded-full bg-brand-600 transition-transform duration-100 ease-linear" style={{ transform: `scaleX(${r.sends / r.audience})` }} />
              </span>
            </span>
            <span className="relative">
              {r.live && !started ? (
                <span data-cur="send-now" className={cn(primaryBtn, 'h-8 w-fit')}>Send now</span>
              ) : (
                <StatusDot color={color[r.status]} pulse={r.status === 'Running'}>{r.status}</StatusDot>
              )}
            </span>
            <span className="relative text-right text-[13px] font-medium tabular-nums">{inr(r.audience)}</span>
            <ChevronRight className="relative h-4 w-4 text-dash-400" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Templates ---------- */

function TemplatesScreen({ t }: { t: number }) {
  const approved = t >= 1300;
  const preview = t >= 2300 + CLICK;
  const list = [
    { name: 'diwali_offer', body: 'Hi {{1}}, take 20% off everything until Sunday.', cat: 'Marketing', status: approved ? 'Approved' : 'In review', quality: approved ? 'High' : '—', used: 'Never', created: '20 Nov' },
    { name: 'order_update', body: 'Hi {{1}}, your order {{2}} has shipped.', cat: 'Utility', status: 'Approved', quality: 'High', used: '2h ago', created: '12 Nov' },
    { name: 'otp_login', body: '{{1}} is your verification code.', cat: 'Authentication', status: 'Approved', quality: 'High', used: '5m ago', created: '4 Nov' },
    { name: 'cart_reminder', body: 'You left something behind, {{1}}. Still want it?', cat: 'Marketing', status: 'Approved', quality: 'Medium', used: '1d ago', created: '2 Nov' },
    { name: 'feedback_request', body: 'How was your order, {{1}}?', cat: 'Utility', status: 'Rejected', quality: '—', used: 'Never', created: '28 Oct' },
  ];
  const color: Record<string, string> = { Approved: '#16a34a', 'In review': '#0284c7', Rejected: '#dc2626' };
  return (
    <div className="relative flex h-full flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="font-display text-[22px] font-bold tracking-tight">Message templates</p>
          <p className="text-[13px] text-dash-500">WhatsApp has to approve a template before you can send it in a campaign.</p>
        </div>
        <div className="flex gap-2">
          <span className={outlineBtn}><RefreshCw className="h-3.5 w-3.5" /> Sync</span>
          <span data-cur="new-template" className={primaryBtn}><Plus className="h-3.5 w-3.5" /> New template</span>
        </div>
      </div>
      <div className={cn(cardCls, 'min-h-0 flex-1 overflow-hidden')}>
        <div className="flex items-center justify-between border-b border-dash-200 px-4 py-3">
          <div className="flex rounded-full bg-dash-100 p-1 text-[12px] font-semibold text-dash-600">
            {['All', 'Approved', 'In review', 'Rejected', 'Paused'].map((x, i) => <span key={x} className={cn('rounded-full px-3 py-1', !i && 'bg-white text-brand-800 shadow-card')}>{x}</span>)}
          </div>
          <div className="flex h-9 w-60 items-center gap-2 rounded-full bg-dash-100 px-3.5 text-dash-500"><Search className="h-4 w-4" /> Search templates</div>
        </div>
        {list.map((x, i) => (
          <div key={x.name} data-cur={i ? undefined : 'template-row'} className="relative flex items-center gap-4 border-b border-dash-100 px-5 py-3">
            {!i && <span className={cn('absolute inset-0 bg-brand-50 transition-opacity duration-700', approved && t < 3000 ? 'opacity-100' : 'opacity-0')} />}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">{i ? <FileText className="h-[18px] w-[18px]" /> : <ImageIcon className="h-[18px] w-[18px]" />}</span>
            <span className="relative min-w-0 flex-1 leading-tight">
              <span className="block text-[14.5px] font-semibold">{x.name}</span>
              <span className="my-0.5 block truncate text-[12.5px] text-dash-500">{x.body}</span>
              <StatusDot color={color[x.status]} pulse={x.status === 'In review'}>{x.status}</StatusDot>
            </span>
            {[['Category', x.cat], ['Last used', x.used], ['Quality', x.quality], ['Created', x.created]].map(([k, v]) => (
              <span key={k} className="relative w-[96px]">
                <span className="block text-[11.5px] text-dash-500">{k}</span>
                <span className="block text-[13px] font-medium">{v}</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {preview && (
          <motion.div key="preview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="absolute inset-0 z-20 flex items-center justify-center bg-forest/50">
            <motion.div initial={{ scale: 0.94, y: 18 }} animate={{ scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }} className="flex h-[490px] w-[800px] overflow-hidden rounded-2xl border border-dash-200 bg-white">
              <div className="flex flex-1 items-center justify-center bg-[#e6f4ea]">
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 28 }} className="w-[262px] rounded-xl rounded-bl-none bg-white p-1.5 text-[#111B21] shadow-lift">
                  <Image src="/demo/diwali-offer.svg" alt="" width={600} height={320} unoptimized className="h-auto w-full rounded-lg" />
                  <p className="px-1.5 pt-2 text-[13px] leading-snug">Hi <b>{'{{1}}'}</b>, take 20% off everything until Sunday. Use code <b>DIWALI20</b> at checkout.</p>
                  <p className="px-1.5 pt-1 text-[11.5px] text-[#667781]">Reply STOP to opt out</p>
                  <div className="mt-2 divide-y divide-dash-100 border-t border-dash-100 text-center text-[13px] font-medium text-[#027EB5]">
                    <p className="py-2">Shop now</p>
                    <p className="py-2">Stop promotions</p>
                  </div>
                </motion.div>
              </div>
              <div className="flex w-[400px] flex-col border-l border-dash-200">
                <div className="border-b border-dash-100 px-5 pt-4">
                  <div className="flex items-start justify-between">
                    <span>
                      <span className="block text-sm font-semibold">diwali_offer</span>
                      <span className="mt-0.5 block text-[13px] text-dash-500">Marketing · EN</span>
                    </span>
                    <span className="flex items-center gap-3"><StatusDot color={color.Approved}>Approved</StatusDot><X className="h-4 w-4 text-dash-500" /></span>
                  </div>
                  <div className="mt-3 flex gap-4 text-sm font-medium"><span className="pb-2 text-dash-500">Analytics</span><span className="border-b-2 border-brand-700 pb-2 text-brand-700">Details</span></div>
                </div>
                <dl data-cur="preview" className="flex-1 space-y-3.5 px-5 py-5 text-[13px]">
                  {[['Header', 'Image'], ['Variables', '{{1}} · Customer name'], ['Buttons', 'Visit website, Quick reply'], ['Quality', 'High'], ['Created', '20 Nov, 09:12']].map(([k, v]) => (
                    <div key={k} className="flex justify-between"><dt className="text-dash-500">{k}</dt><dd className="font-medium">{v}</dd></div>
                  ))}
                </dl>
                <div className="flex gap-2 border-t border-dash-100 bg-dash-50 px-5 py-3">
                  <span className={cn(outlineBtn, 'flex-1 justify-center')}><Copy className="h-3.5 w-3.5" /> Duplicate</span>
                  <span className={cn(btnCls, 'flex-1 justify-center bg-red-50 text-red-700')}><Trash2 className="h-3.5 w-3.5" /> Delete</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Flows (mirrors flows editor: FlowBuilder + NodeBase) ---------- */

const FC = {
  primary: '#15803d', primaryBg: '#f0fdf4', primaryBorder: '#bbf7d0',
  amber: '#d97706', amberBg: '#fffbeb', amberBorder: '#fde68a',
  violet: '#7c3aed', violetBg: '#f5f3ff', violetBorder: '#ddd6fe',
  sky: '#0284c7', skyBg: '#f0f9ff', skyBorder: '#bae6fd',
  orange: '#ea580c', orangeBg: '#fff7ed', orangeBorder: '#fed7aa',
  gray100: '#ecf2ee', gray200: '#dce4df', gray400: '#5e6e66', gray900: '#0b1f17',
};

const blockGroups = [
  { label: 'Send', items: [
    { label: 'Text & Buttons', desc: 'Message with up to 3 buttons', icon: MessageCircle, c: FC.primary, bg: FC.primaryBg, b: FC.primaryBorder },
    { label: 'Media & Buttons', desc: 'Image, video or file with buttons', icon: ImageIcon, c: FC.primary, bg: FC.primaryBg, b: FC.primaryBorder },
    { label: 'List Menu', desc: 'Up to 10 options in a list', icon: List, c: FC.violet, bg: FC.violetBg, b: FC.violetBorder },
    { label: 'Template', desc: 'Approved WhatsApp template', icon: Zap, c: FC.amber, bg: FC.amberBg, b: FC.amberBorder },
  ] },
  { label: 'Ask', items: [
    { label: 'Ask Question', desc: 'Save a reply, with validation', icon: HelpCircle, c: FC.sky, bg: FC.skyBg, b: FC.skyBorder },
    { label: 'Ask Location', desc: "Request the user's location", icon: MapPin, c: FC.sky, bg: FC.skyBg, b: FC.skyBorder },
    { label: 'WhatsApp Form', desc: 'Send a Meta WhatsApp Flow form', icon: FileText, c: FC.violet, bg: FC.violetBg, b: FC.violetBorder },
  ] },
  { label: 'Logic', items: [
    { label: 'Condition', desc: 'Branch on a variable', icon: GitBranch, c: FC.violet, bg: FC.violetBg, b: FC.violetBorder },
    { label: 'Business Hours', desc: 'Branch on open / closed', icon: Clock, c: FC.orange, bg: FC.orangeBg, b: FC.orangeBorder },
  ] },
];
const payBlock = { label: 'Collect Payment', desc: 'WhatsApp Pay order with paid / not paid', icon: CreditCard, c: FC.primary, bg: FC.primaryBg, b: FC.primaryBorder };

function BlockItem({ it, active }: { it: (typeof blockGroups)[number]['items'][number]; active?: boolean }) {
  return (
    <div className={cn('flex items-center gap-2.5 rounded-lg px-2 py-1.5', active && 'bg-dash-50 ring-1 ring-dash-200')}>
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border" style={{ background: it.bg, borderColor: it.b, color: it.c }}>
        <it.icon className="h-3.5 w-3.5" />
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[12.5px] font-semibold text-dash-900">{it.label}</span>
        <span className="block truncate text-[10.5px] text-dash-500">{it.desc}</span>
      </span>
    </div>
  );
}

function FlowNode({ x, y, accent, tint, icon: Icon, label, selected, children, inHandle = true }: { x: number; y: number; accent: string; tint: string; icon: React.ComponentType<{ className?: string }>; label: string; selected?: boolean; children: React.ReactNode; inHandle?: boolean }) {
  return (
    <div
      className="absolute bg-white"
      style={{
        left: x,
        top: y,
        width: NODE_W,
        borderRadius: 14,
        border: `1px solid ${selected ? accent : '#dce4df'}`,
        boxShadow: selected ? `0 0 0 3px ${accent}26, 0 10px 28px rgba(11,31,23,0.12)` : '0 1px 2px rgba(11,31,23,0.05), 0 6px 16px rgba(11,31,23,0.06)',
      }}
    >
      {inHandle && <span className="absolute -left-[5px] top-[18px] h-2.5 w-2.5 rounded-full border-2 border-white" style={{ background: accent }} />}
      <div className="flex h-11 items-center gap-2 border-b px-3" style={{ borderColor: FC.gray100, background: tint }}>
        <span className="flex h-[26px] w-[26px] items-center justify-center rounded-lg border" style={{ background: `${accent}17`, borderColor: `${accent}2e`, color: accent }}>
          <Icon className="h-3.5 w-3.5" />
        </span>
        <span className="truncate text-[12.5px] font-bold" style={{ color: FC.gray900 }}>
          {label}
        </span>
      </div>
      <div className="p-2.5">{children}</div>
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-1.5 text-[9.5px] font-bold uppercase tracking-[0.06em]" style={{ color: FC.gray400 }}>{children}</p>;
}

function NodeButton({ children, color = FC.primary }: { children: React.ReactNode; color?: string }) {
  return (
    <div className="relative mt-1.5 flex h-7 items-center justify-center rounded-lg border text-[11.5px] font-semibold" style={{ borderColor: FC.gray200, color }}>
      {children}
      <span className="absolute -right-[16px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-2 border-white" style={{ background: color }} />
    </div>
  );
}

/** Bezier edge between two canvas points, React Flow style. */
function edge(ax: number, ay: number, bx: number, by: number) {
  const dx = Math.max(16, (bx - ax) / 2);
  return `M${ax} ${ay} C ${ax + dx} ${ay}, ${bx - dx} ${by}, ${bx} ${by}`;
}

const SIDEBAR_W = 230;
const NODE_W = 176;
/** Where the dragged block lands on the canvas. */
const PAY = { x: 616, y: 70 };
const GRABBED = 1500 + CLICK;
const DROPPED = 2350 + 820;
const isDragging = (t: number) => t >= GRABBED && t < DROPPED;
const roundIcon = 'flex h-9 w-9 items-center justify-center rounded-full border border-dash-200 bg-white text-dash-600';

/** The block being dragged; hangs from the pointer, so the two can never drift apart. */
function DragGhost() {
  return (
    <motion.div
      initial={{ scale: 0.95, rotate: 0, opacity: 0 }}
      animate={{ scale: 1, rotate: -2.5, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
      className="absolute -left-12 -top-5 w-[200px] rounded-xl border border-dash-200 bg-white p-1 shadow-[0_16px_34px_-8px_rgba(11,31,23,0.32)]"
    >
      <BlockItem it={payBlock} />
    </motion.div>
  );
}

function FlowsScreen({ t }: { t: number }) {
  const searching = t >= 1000;
  const query = 'pay'.slice(0, Math.floor(progress(t, 1050, 1450) * 3));
  const dragging = isDragging(t);
  const dropped = t >= DROPPED;
  const linked = t >= DROPPED + 200;
  const live = t >= 4500;
  const saving = t >= 5700 && t < 6200;
  const dirty = dropped && t < 5700;

  return (
    <div className="flex h-full flex-col bg-white">
      {/* editor top bar */}
      <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-dash-200 px-3">
        <span className={roundIcon}><ArrowLeft className="h-4 w-4" /></span>
        <span className="px-1 leading-tight">
          <span className="flex items-center gap-1.5 text-[14.5px] font-bold">Pricing enquiries <Pencil className="h-3 w-3 text-dash-400" /></span>
          <span className={cn('block text-[11.5px]', dirty ? 'font-medium text-amber-800' : 'text-dash-500')}>{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className={roundIcon}><Undo2 className="h-4 w-4" /></span>
          <span className={cn(roundIcon, 'text-dash-300')}><Redo2 className="h-4 w-4" /></span>
          <span className={outlineBtn}><Sparkles className="h-3.5 w-3.5 text-brand-700" /> Edit with AI</span>
          <span className={outlineBtn}><Bot className="h-3.5 w-3.5 text-brand-700" /> AI start</span>
          <span className="flex w-[86px] items-center gap-2 px-1 text-[12.5px] font-semibold"><span data-cur="toggle" className="flex"><Switch on={live} /></span> {live ? 'Live' : 'Draft'}</span>
          <span data-cur="save" className={cn(dirty || saving ? primaryBtn : outlineBtn, 'w-[92px] justify-center transition-colors')}>
            {saving ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : dirty ? <Save className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" />}
            {saving ? 'Saving' : dirty ? 'Save' : 'Saved'}
          </span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* block library */}
        <aside className="flex shrink-0 flex-col border-r border-dash-200 bg-white" style={{ width: SIDEBAR_W }}>
          <div className="border-b px-3 pb-2 pt-3" style={{ borderColor: FC.gray100 }}>
            <p className="mb-2 flex items-center justify-between text-[13px] font-bold">Blocks <span className="text-[11px] font-medium tabular-nums text-dash-500">{dropped ? 5 : 4}/200</span></p>
            <div data-cur="search" className={cn('flex h-9 items-center gap-2 rounded-full border px-3 text-[12px] transition-shadow', searching && !dropped ? 'border-brand-500 ring-4 ring-brand-500/15' : 'border-dash-200')}>
              <Search className="h-3.5 w-3.5 text-dash-400" />
              {query ? <span className="text-dash-900">{query}<span className="ml-px inline-block h-3.5 w-px translate-y-0.5 animate-pulse bg-brand-600" /></span> : <span className="text-dash-400">Search blocks</span>}
            </div>
            <p className="mt-2 flex items-center gap-1 text-[10.5px] text-dash-400">
              <MousePointerClick className="h-3 w-3" /> Click or drag to add
            </p>
          </div>
          <div className="flex-1 overflow-hidden px-2 pt-2">
            {query.length >= 2 ? (
              <>
                <p className="px-2 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-dash-400">Actions</p>
                <div data-cur="pay-block" className={cn('transition-opacity', dragging && 'opacity-40')}>
                  <BlockItem it={payBlock} active={t >= 2000} />
                </div>
              </>
            ) : (
              blockGroups.map((grp) => (
                <div key={grp.label} className="mb-1">
                  <p className="px-2 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-[0.06em] text-dash-400">{grp.label}</p>
                  {grp.items.map((it) => (
                    <BlockItem key={it.label} it={it} />
                  ))}
                </div>
              ))
            )}
          </div>
        </aside>

        {/* canvas */}
        <div className="relative min-w-0 flex-1 overflow-hidden" style={{ background: '#f4f8f5', backgroundImage: 'radial-gradient(#c5d0c9 1.1px, transparent 1.1px)', backgroundSize: '20px 20px' }}>
          <span data-cur="canvas" className="absolute left-1/2 top-[70%] h-px w-px" />
          <span data-cur="drop" className="absolute h-px w-px" style={{ left: PAY.x + 48, top: PAY.y + 22 }} />
          <svg className="absolute inset-0 h-full w-full overflow-visible">
            {[
              edge(16 + NODE_W + 5, 40 + 22, 216 - 5, 40 + 22),
              edge(216 + NODE_W + 6, 179, 416 - 5, 24 + 22),
              edge(216 + NODE_W + 6, 213, 416 - 5, 300 + 22),
            ].map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#94a39b" strokeWidth="1.6" />
            ))}
            {linked && (
              <motion.path d={edge(416 + NODE_W + 6, 205, PAY.x - 5, PAY.y + 22)} fill="none" stroke={FC.primary} strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
            )}
          </svg>

          <FlowNode x={16} y={40} accent={FC.primary} tint="#f0fdf4" icon={GitBranch} label="Flow Start" inHandle={false}>
            <FieldLabel>Keywords</FieldLabel>
            <div className="flex flex-wrap gap-1">
              {['price', 'pricing', 'cost'].map((k) => (
                <span key={k} className="rounded-md border px-1.5 py-0.5 text-[11px] font-medium" style={{ borderColor: FC.primaryBorder, background: FC.primaryBg, color: FC.primary }}>
                  {k}
                </span>
              ))}
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t pt-2 text-[11px] text-dash-600" style={{ borderColor: FC.gray100 }}>
              Start on any message
              <span className="relative inline-block h-[14px] w-[24px] rounded-full bg-dash-300">
                <span className="absolute left-[2px] top-[2px] h-[10px] w-[10px] rounded-full bg-white" />
              </span>
            </div>
            <span className="absolute -right-[5px] top-[18px] h-2.5 w-2.5 rounded-full border-2 border-white" style={{ background: FC.primary }} />
          </FlowNode>

          <FlowNode x={216} y={40} accent={FC.primary} tint="#f0fdf4" icon={MessageCircle} label="Text & Buttons">
            <div className="h-16 rounded-lg px-2 py-1.5 text-[11.5px] leading-snug text-dash-700" style={{ background: '#f4f8f5' }}>
              Hi {'{{name}}'} 👋 Our linen kurtas start at ₹999. What would you like to do?
            </div>
            <NodeButton>View catalogue</NodeButton>
            <NodeButton>Talk to sales</NodeButton>
          </FlowNode>

          <FlowNode x={416} y={24} accent={FC.primary} tint="#f0fdf4" icon={ImageIcon} label="Media & Buttons">
            <div className="relative h-[74px] overflow-hidden rounded-lg">
              <Image src="/demo/diwali-offer.svg" alt="" fill unoptimized className="object-cover" />
            </div>
            <p className="mt-1.5 h-[26px] text-[11px] leading-snug text-dash-600">Festive edit · 12 styles</p>
            <NodeButton>Buy now</NodeButton>
          </FlowNode>

          <FlowNode x={416} y={300} accent={FC.orange} tint="#fff7ed" icon={Headphones} label="Human Handoff">
            <FieldLabel>Assign to</FieldLabel>
            <div className="flex items-center justify-between rounded-lg border px-2 py-1.5 text-[11.5px] text-dash-800" style={{ borderColor: FC.gray200 }}>
              Sales team <ChevronDown className="h-3 w-3 text-dash-400" />
            </div>
            <p className="mt-2 text-[10.5px] text-dash-400">Notifies the assigned agent</p>
          </FlowNode>

          <AnimatePresence>
            {dropped && (
              <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 26 }} className="absolute inset-0" style={{ transformOrigin: `${PAY.x + NODE_W / 2}px ${PAY.y + 40}px` }}>
                <FlowNode x={PAY.x} y={PAY.y} accent={FC.primary} tint="#f0fdf4" icon={CreditCard} label="Collect Payment" selected={t < 5000}>
                  <FieldLabel>Amount</FieldLabel>
                  <div className="rounded-lg border px-2 py-1.5 text-[12px] font-semibold text-dash-900" style={{ borderColor: FC.gray200 }}>
                    ₹1,299.00 <span className="font-normal text-dash-400">· UPI</span>
                  </div>
                  <NodeButton>Paid</NodeButton>
                  <NodeButton color="#e11d48">Not paid</NodeButton>
                </FlowNode>
              </motion.div>
            )}
          </AnimatePresence>

          {/* zoom controls + minimap */}
          <div className="absolute bottom-4 left-4 flex flex-col overflow-hidden rounded-lg border border-dash-200 bg-white text-dash-500 shadow-sm">
            {[Plus, Minus, Maximize2].map((Ico, k) => (
              <span key={k} className="flex h-7 w-7 items-center justify-center border-b border-dash-100 last:border-b-0">
                <Ico className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
          <div className="absolute bottom-4 right-4 h-[84px] w-[132px] rounded-lg border border-dash-200 bg-white p-2 shadow-sm">
            <div className="relative h-full w-full">
              {[[2, 14], [28, 14], [54, 8], [54, 46], ...(dropped ? [[80, 18]] : [])].map(([l, tp], k) => (
                <span key={k} className="absolute h-4 w-[20px] rounded-sm bg-dash-300" style={{ left: `${l}%`, top: tp }} />
              ))}
              <span className="absolute inset-0 rounded border-2 border-brand-600/40" />
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

/* ---------- Standalone flow editor (used by the chatbot sections) ---------- */

const FW = W - SIDEBAR; // editor area of the dashboard canvas
const FH = H - CHROME - HEADER;
const FLOW_LOOP = 7800;

/**
 * The dashboard's flow editor on its own, scaled to fit — same Blocks library,
 * top bar, nodes and drag-and-drop animation as the Flows screen above.
 */
export function FlowEditorDemo() {
  const { ref, t, reduce } = useClock(FLOW_LOOP, FLOW_LOOP - 900, 50);
  const { box, scale } = useFitScale(FW);
  return (
    <div ref={ref}>
      <div ref={box} role="img" aria-label="Demo of the BigBrosAI flow editor" className="frame-shine relative w-full rounded-2xl" style={{ height: FH * scale }}>
        <div className="absolute left-0 top-0 origin-top-left overflow-hidden rounded-2xl border border-black/10 bg-white text-left text-[13px] text-dash-900 shadow-lift" style={{ width: FW, height: FH, transform: `scale(${scale})` }}>
          <FlowsScreen t={t} />
          <Toasts scene="flows" t={t} />
          {!reduce && <DemoCursor way={flowWay} t={t}>{isDragging(t) && <DragGhost key="ghost" />}</DemoCursor>}
        </div>
      </div>
    </div>
  );
}
