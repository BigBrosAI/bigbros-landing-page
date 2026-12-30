"use client";

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Download, ImageIcon } from 'lucide-react';
import { PhoneFields, download, inputCls, labelCls, panelCls, useQr } from '@/components/tools/shared';
import { waLink } from '@/lib/tools';
import { cn } from '@/lib/utils';

const themes = [
  { id: 'forest', label: 'Dark green', bg: '#0B2E23', fg: '#FFFFFF', accent: '#BEF264' },
  { id: 'mint', label: 'Mint', bg: '#CFF5DC', fg: '#0B2E23', accent: '#15803D' },
  { id: 'amber', label: 'Yellow', bg: '#FCE9B0', fg: '#0B2E23', accent: '#92400E' },
  { id: 'white', label: 'White', bg: '#FFFFFF', fg: '#0B2E23', accent: '#15803D' },
];

// A4 at 300 dpi.
const W = 2480;
const H = 3508;

/** Splits text into lines that fit `max` pixels, shrinking the font until it needs at most `lines`. */
function fit(ctx: CanvasRenderingContext2D, text: string, size: number, max: number, lines: number, family: string) {
  for (let s = size; ; s -= 8) {
    ctx.font = `800 ${s}px ${family}`;
    const out: string[] = [];
    let line = '';
    for (const word of text.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > max) {
        out.push(line);
        line = word;
      } else line = next;
    }
    out.push(line);
    if ((out.length <= lines && out.every((l) => ctx.measureText(l).width <= max)) || s <= 60) return { size: s, lines: out.slice(0, lines) };
  }
}

export function QrPosterMaker() {
  const [cc, setCc] = useState('91');
  const [number, setNumber] = useState('');
  const [brand, setBrand] = useState('');
  const [headline, setHeadline] = useState('Order on WhatsApp');
  const [sub, setSub] = useState('Scan the code to start a chat');
  const [message, setMessage] = useState('Hi! I scanned your poster.');
  const [theme, setTheme] = useState(themes[0]);
  const [poster, setPoster] = useState('');

  const valid = number.replace(/\D/g, '').length >= 6;
  const { png } = useQr(valid ? waLink(cc, number, message) : '', { size: 1400 });

  useEffect(() => {
    if (!png) return;
    let alive = true;
    const img = new window.Image();
    img.onload = async () => {
      await document.fonts.ready;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      if (!ctx || !alive) return;
      const family = getComputedStyle(document.body).getPropertyValue('--font-display') || 'sans-serif';
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.textAlign = 'center';
      ctx.fillStyle = theme.accent;
      ctx.font = `700 110px ${family}`;
      ctx.fillText(brand.trim(), W / 2, 330, W - 400);
      const h = fit(ctx, headline.trim() || ' ', 290, W - 360, 2, family);
      ctx.fillStyle = theme.fg;
      ctx.font = `800 ${h.size}px ${family}`;
      h.lines.forEach((l, i) => ctx.fillText(l, W / 2, 690 + i * h.size * 1.1));
      const box = 1640;
      const y = 1130;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect((W - box) / 2, y, box, box, 120);
      ctx.fill();
      ctx.lineWidth = 10;
      ctx.strokeStyle = theme.accent;
      ctx.stroke();
      ctx.drawImage(img, (W - 1400) / 2, y + 120, 1400, 1400);
      ctx.fillStyle = theme.fg;
      ctx.font = `600 104px ${family}`;
      ctx.fillText(sub.trim(), W / 2, 2990, W - 360);
      ctx.fillStyle = theme.accent;
      ctx.font = `800 140px ${family}`;
      ctx.fillText(`+${cc} ${number.trim()}`, W / 2, 3220, W - 360);
      if (alive) setPoster(canvas.toDataURL('image/png'));
    };
    img.src = png;
    return () => {
      alive = false;
    };
  }, [png, brand, headline, sub, theme, cc, number]);

  const ready = valid && poster;
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] [&>*]:min-w-0">
      <div className={cn(panelCls, 'space-y-5')}>
        <PhoneFields cc={cc} setCc={setCc} number={number} setNumber={setNumber} />
        <label className="block">
          <span className={labelCls}>Business name</span>
          <input value={brand} maxLength={40} onChange={(e) => setBrand(e.target.value)} placeholder="Hearth & Loom" className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>Headline</span>
          <input value={headline} maxLength={50} onChange={(e) => setHeadline(e.target.value)} className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>Line under the code</span>
          <input value={sub} maxLength={60} onChange={(e) => setSub(e.target.value)} className={inputCls} />
        </label>
        <label className="block">
          <span className={labelCls}>Message customers will send</span>
          <input value={message} onChange={(e) => setMessage(e.target.value)} className={inputCls} />
        </label>
        <div role="group" aria-label="Poster colour">
          <span className={labelCls}>Colour</span>
          <div className="flex flex-wrap gap-2">
            {themes.map((t) => (
              <button key={t.id} type="button" aria-pressed={theme.id === t.id} onClick={() => setTheme(t)} className={cn('inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold', theme.id === t.id ? 'border-brand-700 ring-2 ring-brand-200' : 'border-input')}>
                <span className="h-5 w-5 rounded-full ring-1 ring-black/15" style={{ background: t.bg }} /> {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={cn(panelCls, 'flex flex-col items-center justify-center text-center')}>
        {ready ? (
          <>
            <Image src={poster} alt="Poster preview" width={310} height={439} unoptimized className="rounded-xl shadow-lift ring-1 ring-border" />
            <button type="button" onClick={() => download(poster, 'whatsapp-qr-poster.png')} className="shine mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">
              <Download className="h-4 w-4" /> Download A4 poster
            </button>
            <p className="mt-3 text-[13px] text-ink-600">PNG, A4 at print quality</p>
          </>
        ) : (
          <div className="py-16 text-ink-600">
            <ImageIcon className="mx-auto h-12 w-12" />
            <p className="mt-4 text-[15px]">Enter your WhatsApp number to see your poster</p>
          </div>
        )}
      </div>
    </div>
  );
}
