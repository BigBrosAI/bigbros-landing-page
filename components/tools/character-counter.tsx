"use client";

import { useState } from 'react';
import { CopyButton, inputCls, labelCls, panelCls } from '@/components/tools/shared';
import { cn } from '@/lib/utils';

const limits = [
  { name: 'Template body', max: 1024 },
  { name: 'Template header (text)', max: 60 },
  { name: 'Template footer', max: 60 },
  { name: 'Template button', max: 25 },
  { name: 'Quick reply button in a chat', max: 20 },
  { name: 'Photo or video caption', max: 1024 },
  { name: 'Normal message', max: 4096 },
];

export function CharacterCounter() {
  const [text, setText] = useState('Hi {{1}}, your order {{2}} has been shipped and will reach you by {{3}}. Reply here if you need any help.');
  const n = Array.from(text).length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const lines = text ? text.split('\n').length : 0;
  const vars = new Set(text.match(/\{\{\s*[\w]+\s*\}\}/g) ?? []).size;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 [&>*]:min-w-0">
      <div className={panelCls}>
        <label className="block">
          <span className={labelCls}>Your message</span>
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={11} className={`${inputCls} h-auto resize-y py-3 leading-relaxed`} />
        </label>
        <dl className="mt-5 grid grid-cols-2 gap-3 text-center sm:grid-cols-4">
          {[['Characters', n], ['Words', words], ['Lines', lines], ['Variables', vars]].map(([k, v]) => (
            <div key={k} className="flex flex-col-reverse rounded-2xl bg-muted/60 p-3">
              <dt className="text-[13px] text-ink-600">{k}</dt>
              <dd className="font-display text-2xl font-bold tabular-nums">{Number(v).toLocaleString('en-IN')}</dd>
            </div>
          ))}
        </dl>
        <CopyButton text={text} label="Copy message" className="mt-5" />
      </div>
      <div className={panelCls}>
        <h2 className="text-xl font-bold tracking-tight">Does it fit?</h2>
        <ul className="mt-3">
          {limits.map((l) => {
            const over = n - l.max;
            return (
              <li key={l.name} className="border-b border-border py-3.5 last:border-0">
                <span className="flex items-baseline justify-between gap-4 text-[15px]">
                  <span className="font-semibold">{l.name}</span>
                  <span className={cn('shrink-0 text-right text-sm font-semibold tabular-nums', over > 0 ? 'text-red-700' : 'text-brand-800')}>
                    {over > 0 ? `${over.toLocaleString('en-IN')} too long` : `${(-over).toLocaleString('en-IN')} left`}
                  </span>
                </span>
                <span className="mt-2 block h-2 overflow-hidden rounded-full bg-muted">
                  <span className={cn('block h-full rounded-full', over > 0 ? 'bg-red-600' : 'bg-brand-600')} style={{ width: `${Math.min(100, (n / l.max) * 100)}%` }} />
                </span>
                <span className="mt-1 block text-[13px] text-ink-600">Limit: {l.max.toLocaleString('en-IN')} characters</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
