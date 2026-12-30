"use client";

import { useState } from 'react';
import { CopyButton, inputCls, labelCls, panelCls } from '@/components/tools/shared';
import { cn } from '@/lib/utils';

const kinds = ['order updates', 'booking reminders', 'payment reminders', 'offers', 'new arrivals', 'event news'];
const often = ['', 'about once a week', 'about twice a month', 'about once a month'];

const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

export function OptInGenerator() {
  const [brand, setBrand] = useState('');
  const [picked, setPicked] = useState(['order updates', 'offers']);
  const [freq, setFreq] = useState('');
  const name = brand.trim() || 'your business';
  const what = list(kinds.filter((k) => picked.includes(k))) || 'updates';
  const f = freq ? `, ${freq}` : '';

  const texts = [
    { title: 'Checkbox for a website or form', text: `Send me ${what} from ${name} on WhatsApp${f}. I can reply STOP at any time.` },
    { title: 'Shop counter or QR poster', text: `Scan to get ${what} from ${name} on WhatsApp${f}. Send “JOIN” to start and “STOP” to leave.` },
    { title: 'Asking in a chat', text: `Would you like ${what} from ${name} here on WhatsApp${f}? Reply YES to join. You can reply STOP at any time.` },
    { title: 'Asking on a call', text: `Can ${name} send you ${what} on WhatsApp${f}? You can stop them whenever you like.` },
    { title: 'Welcome message', text: `Thanks for joining! ${name} will send you ${what} on WhatsApp${f}. Reply STOP if you change your mind.` },
    { title: 'Reply to STOP', text: `Done. ${name} won’t send you these updates any more. Changed your mind? Reply JOIN.` },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] [&>*]:min-w-0">
      <div className={cn(panelCls, 'space-y-6 self-start')}>
        <label className="block">
          <span className={labelCls}>Business name</span>
          <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Hearth & Loom" className={inputCls} />
        </label>
        <fieldset>
          <legend className={labelCls}>What will you send?</legend>
          <div className="mt-1 grid gap-1 sm:grid-cols-2">
            {kinds.map((k) => (
              <label key={k} className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px] first-letter:uppercase">
                <input type="checkbox" checked={picked.includes(k)} onChange={() => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]))} className="h-5 w-5 accent-[hsl(var(--primary))]" />
                {k[0].toUpperCase() + k.slice(1)}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className={labelCls}>How often?</span>
          <select value={freq} onChange={(e) => setFreq(e.target.value)} className={inputCls}>
            {often.map((o) => (
              <option key={o} value={o}>{o ? o[0].toUpperCase() + o.slice(1) : 'Don’t mention it'}</option>
            ))}
          </select>
        </label>
        <p className="text-[13.5px] leading-relaxed text-ink-600">This is helpful wording, not legal advice. Keep a record of when and where each person agreed.</p>
      </div>
      <ul className={cn(panelCls, 'divide-y divide-border !py-2')}>
        {texts.map((t) => (
          <li key={t.title} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-[15px] font-bold">{t.title}</h2>
              <p className="mt-1 text-[15.5px] leading-relaxed text-ink-600">{t.text}</p>
            </div>
            <CopyButton text={brand.trim() ? t.text : ''} label="Copy" className="shrink-0 self-start sm:self-center" />
          </li>
        ))}
        {!brand.trim() && <li className="py-4 text-sm font-semibold text-brand-800">Add your business name to copy these.</li>}
      </ul>
    </div>
  );
}
