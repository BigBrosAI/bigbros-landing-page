"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Download, QrCode } from 'lucide-react';
import { CopyButton, download, inputCls, labelCls, panelCls, useQr } from '@/components/tools/shared';
import { upiLink } from '@/lib/tools';
import { cn } from '@/lib/utils';

export function UpiQrGenerator() {
  const [vpa, setVpa] = useState('');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const link = upiLink({ vpa, name, amount, note });
  const badVpa = vpa.trim() !== '' && !upiLink({ vpa, name: 'x', amount: '', note: '' });
  const badAmount = amount.trim() !== '' && !(Number(amount) > 0);
  const { png } = useQr(link, { size: 768 });
  const message = link ? `Hi! Please pay ${amount ? `₹${amount} ` : ''}to ${name.trim()} by UPI.\nUPI ID: ${vpa.trim()}${note.trim() ? `\nFor: ${note.trim()}` : ''}` : '';

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] [&>*]:min-w-0">
      <div className={cn(panelCls, 'space-y-5')}>
        <label className="block">
          <span className={labelCls}>Your UPI ID</span>
          <input value={vpa} onChange={(e) => setVpa(e.target.value)} placeholder="yourshop@bank" autoCapitalize="none" autoComplete="off" spellCheck={false} aria-invalid={badVpa} className={inputCls} />
          {badVpa && <span role="alert" className="mt-1.5 block text-[13px] text-red-700">Enter a UPI ID like yourshop@bank</span>}
        </label>
        <label className="block">
          <span className={labelCls}>Name customers will see</span>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Hearth & Loom" className={inputCls} />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className={labelCls}>Amount in ₹ (optional)</span>
            <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="1299" aria-invalid={badAmount} className={inputCls} />
            {badAmount && <span role="alert" className="mt-1.5 block text-[13px] text-red-700">Enter a number more than 0</span>}
          </label>
          <label className="block">
            <span className={labelCls}>Note (optional)</span>
            <input value={note} maxLength={50} onChange={(e) => setNote(e.target.value)} placeholder="Order 1042" className={inputCls} />
          </label>
        </div>
        <p className="text-[13.5px] leading-relaxed text-ink-600">Leave the amount empty for a counter QR, so customers can type it themselves. Everything stays in your browser.</p>
      </div>
      <div className={cn(panelCls, 'flex flex-col items-center justify-center text-center')}>
        {png ? (
          <>
            <Image src={png} alt={`UPI QR code for ${name.trim()}`} width={260} height={260} unoptimized className="rounded-2xl ring-1 ring-border" />
            <p className="mt-4 text-lg font-bold">{name.trim()}</p>
            <p className="break-all text-sm text-ink-600">{vpa.trim()}{amount && ` · ₹${Number(amount).toLocaleString('en-IN')}`}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => download(png, 'upi-qr.png')} className="shine inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">
                <Download className="h-4 w-4" /> Download QR
              </button>
              <CopyButton text={message} label="Copy WhatsApp message" className="border border-input bg-card text-foreground hover:bg-muted" />
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-ink-600">Scan it and pay ₹1 to yourself from another phone before you print it.</p>
          </>
        ) : (
          <div className="py-16 text-ink-600">
            <QrCode className="mx-auto h-12 w-12" />
            <p className="mt-4 text-[15px]">Enter your UPI ID and name to see the QR code</p>
          </div>
        )}
      </div>
    </div>
  );
}
