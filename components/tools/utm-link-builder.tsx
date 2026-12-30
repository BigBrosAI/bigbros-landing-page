"use client";

import { useState } from 'react';
import { CopyButton, inputCls, labelCls, panelCls } from '@/components/tools/shared';
import { utmLink } from '@/lib/tools';
import { cn } from '@/lib/utils';

const presets = [
  { label: 'WhatsApp broadcast', source: 'whatsapp', medium: 'broadcast' },
  { label: 'WhatsApp status', source: 'whatsapp', medium: 'status' },
  { label: 'WhatsApp chat', source: 'whatsapp', medium: 'chat' },
  { label: 'Instagram bio', source: 'instagram', medium: 'bio' },
  { label: 'QR code', source: 'qr', medium: 'print' },
  { label: 'Email', source: 'email', medium: 'newsletter' },
];

export function UtmLinkBuilder() {
  const [url, setUrl] = useState('');
  const [source, setSource] = useState('whatsapp');
  const [medium, setMedium] = useState('broadcast');
  const [campaign, setCampaign] = useState('');
  const [content, setContent] = useState('');
  const link = utmLink({ url, source, medium, campaign, content });
  const badUrl = url.trim() !== '' && !utmLink({ url, source: 'a', medium: 'a', campaign: 'a', content: '' });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] [&>*]:min-w-0">
      <div className={cn(panelCls, 'space-y-5')}>
        <label className="block">
          <span className={labelCls}>Page you want people to open</span>
          <input type="url" inputMode="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="yourstore.com/sale" aria-invalid={badUrl} className={inputCls} />
          {badUrl && <span role="alert" className="mt-1.5 block text-[13px] text-red-700">Enter a web address like yourstore.com/sale</span>}
        </label>
        <div role="group" aria-label="Where you’ll share it">
          <span className={labelCls}>Where will you share it?</span>
          <div className="flex flex-wrap gap-2">
            {presets.map((p) => {
              const on = source === p.source && medium === p.medium;
              return (
                <button key={p.label} type="button" aria-pressed={on} onClick={() => { setSource(p.source); setMedium(p.medium); }} className={cn('h-10 rounded-full border px-4 text-sm font-semibold transition-colors', on ? 'border-forest bg-forest text-white' : 'border-input hover:border-brand-400')}>
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>
        <label className="block">
          <span className={labelCls}>Campaign name</span>
          <input value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="Holi sale 2027" className={inputCls} />
        </label>
        <div className="grid gap-5 sm:grid-cols-3">
          <label className="block">
            <span className={labelCls}>Source</span>
            <input value={source} onChange={(e) => setSource(e.target.value)} className={inputCls} />
          </label>
          <label className="block">
            <span className={labelCls}>Medium</span>
            <input value={medium} onChange={(e) => setMedium(e.target.value)} className={inputCls} />
          </label>
          <label className="block">
            <span className={labelCls}>Version (optional)</span>
            <input value={content} onChange={(e) => setContent(e.target.value)} placeholder="button a" className={inputCls} />
          </label>
        </div>
      </div>
      <div className={cn(panelCls, 'flex flex-col')}>
        <h2 className="text-xl font-bold tracking-tight">Your tracked link</h2>
        <p aria-live="polite" className={cn('mt-4 min-h-[8rem] break-all rounded-2xl bg-muted/60 p-5 font-mono text-[14px] leading-relaxed', !link && 'font-sans text-ink-600')}>
          {link || 'Add a web address and a campaign name to create the link.'}
        </p>
        <CopyButton text={link} label="Copy link" className="mt-5 self-start" />
        <p className="mt-6 text-[14.5px] leading-relaxed text-ink-600">Names are changed to lowercase with dashes, because analytics tools count “Holi Sale” and “holi-sale” as two different campaigns.</p>
      </div>
    </div>
  );
}
