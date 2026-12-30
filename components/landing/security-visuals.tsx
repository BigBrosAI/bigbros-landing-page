import { Check, KeyRound, Lock, X } from 'lucide-react';
import { BrandTile } from '@/components/landing/brand-icon';
import { cn } from '@/lib/utils';

/* Small pictures of each safeguard, drawn like the dashboard. Decorative, example data only. */

const box = 'w-full rounded-2xl bg-white text-[14px] text-foreground shadow-card';

export function AccessVisual() {
  const rows: [string, boolean, boolean][] = [
    ['Reply to assigned chats', true, true],
    ['Send campaigns', true, false],
    ['Manage billing', true, false],
  ];
  return (
    <div aria-hidden className={cn(box, 'overflow-hidden')}>
      <p className="grid grid-cols-[1fr_4rem_4rem] bg-muted px-4 py-2.5 text-center text-[13px] font-semibold">
        <span className="text-left">Access</span><span>Owner</span><span>Agent</span>
      </p>
      {rows.map(([label, ...on]) => (
        <p key={label} className="grid grid-cols-[1fr_4rem_4rem] items-center border-t border-border px-4 py-3">
          {label}
          {on.map((x, i) => (x ? <Check key={i} className="mx-auto h-4 w-4 text-brand-700" strokeWidth={3} /> : <X key={i} className="mx-auto h-4 w-4 text-ink-500" />))}
        </p>
      ))}
    </div>
  );
}

export function OfficialVisual() {
  return (
    <div aria-hidden className={cn(box, 'flex items-center gap-3 p-4')}>
      <BrandTile slug="whatsapp" size={44} />
      <span className="leading-tight">
        <span className="block font-bold">WhatsApp Business API</span>
        <span className="mt-0.5 block text-[13px] text-ink-600">By Meta</span>
      </span>
    </div>
  );
}

export function HttpsVisual() {
  return (
    <p aria-hidden className={cn(box, 'flex items-center gap-2.5 truncate !rounded-full px-4 py-3')}>
      <Lock className="h-4 w-4 shrink-0 text-brand-700" />
      <span className="truncate"><span className="text-brand-700">https://</span>dashboard.bigbrosai.com</span>
    </p>
  );
}

export function KeyVisual() {
  return (
    <div aria-hidden className={cn(box, 'p-4')}>
      <p className="flex items-center gap-2.5 font-mono text-[13px]">
        <KeyRound className="h-4 w-4 shrink-0 text-brand-700" /> bbai_••••••••••••4f2a
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-[13px]">
        Allowed IPs
        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 font-mono text-brand-800">203.0.113.10</span>
      </p>
    </div>
  );
}

export function EmailAuthVisual() {
  return (
    <div aria-hidden className={cn(box, 'p-4')}>
      <p className="font-semibold">mail.yourbrand.com</p>
      <p className="mt-3 flex flex-wrap gap-2 text-[13px] font-semibold text-brand-800">
        {['DKIM', 'SPF', 'DMARC'].map((x) => (
          <span key={x} className="flex items-center gap-1 rounded-full bg-brand-100 px-2.5 py-1"><Check className="h-3.5 w-3.5" strokeWidth={3} /> {x}</span>
        ))}
      </p>
    </div>
  );
}

export function ConsentVisual() {
  return (
    <div aria-hidden className={cn(box, 'divide-y divide-border px-4')}>
      {([['Ananya S.', 'Opted in', true], ['Rahul K.', 'Opted out', false]] as const).map(([name, state, on]) => (
        <p key={name} className="flex items-center justify-between gap-3 py-3">
          <span className="font-semibold">{name}</span>
          <span className={cn('rounded-full px-2.5 py-0.5 text-[13px] font-semibold', on ? 'bg-brand-100 text-brand-800' : 'bg-muted text-ink-600')}>{state}</span>
        </p>
      ))}
    </div>
  );
}
