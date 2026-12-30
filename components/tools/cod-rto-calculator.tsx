"use client";

import { useState } from 'react';
import { inputCls, labelCls, panelCls } from '@/components/tools/shared';
import { countryRates } from '@/lib/plans';
import { codReturns } from '@/lib/tools';

const inr = (n: number) => `${n < 0 ? '−' : ''}₹${Math.abs(Math.round(n)).toLocaleString('en-IN')}`;
const utility = Number(countryRates.find((c) => c.market === 'India')?.utility ?? 0);

function Money({ label, value, set }: { label: string; value: number; set: (n: number) => void }) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <input type="number" min={0} inputMode="decimal" value={value} onChange={(e) => set(Math.max(0, Number(e.target.value)))} className={inputCls} />
    </label>
  );
}

function Percent({ label, value, set }: { label: string; value: number; set: (n: number) => void }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex justify-between gap-4 text-sm font-medium">
        {label} <span className="tabular-nums text-brand-800">{value}%</span>
      </span>
      <input type="range" min={0} max={100} value={value} onChange={(e) => set(Number(e.target.value))} className="w-full accent-[hsl(var(--primary))]" />
    </label>
  );
}

export function CodRtoCalculator() {
  const [orders, setOrders] = useState(500);
  const [rate, setRate] = useState(25);
  const [ship, setShip] = useState(70);
  const [back, setBack] = useState(60);
  const [pack, setPack] = useState(25);
  const [cut, setCut] = useState(20);
  const r = codReturns({ orders, rate, ship, back, pack, cut, message: utility });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr] [&>*]:min-w-0">
      <div className={`${panelCls} space-y-6`}>
        <Money label="COD orders each month" value={orders} set={setOrders} />
        <Percent label="Orders that come back" value={rate} set={setRate} />
        <div className="grid gap-5 sm:grid-cols-3">
          <Money label="Shipping out (₹)" value={ship} set={setShip} />
          <Money label="Shipping back (₹)" value={back} set={setBack} />
          <Money label="Packing (₹)" value={pack} set={setPack} />
        </div>
        <Percent label="Returns you think you could prevent" value={cut} set={setCut} />
        <p className="text-[13.5px] leading-relaxed text-ink-600">The numbers above are examples. Replace them with your own from your courier bill.</p>
      </div>
      <div aria-live="polite" className="flex flex-col rounded-[2rem] bg-forest p-7 text-white sm:p-9">
        <p className="text-[15px] text-white/85">COD returns cost you</p>
        <p className="mt-1 font-display text-5xl font-bold tabular-nums tracking-tight">{inr(r.loss)}</p>
        <p className="mt-1 text-[15px] text-white/85">a month, or {inr(r.loss * 12)} a year</p>
        <dl className="mt-8 border-t border-white/15 text-[15.5px]">
          {[
            ['Orders returned', Math.round(r.returned).toLocaleString('en-IN')],
            ['Lost on each return', inr(r.each)],
            [`Saved by preventing ${cut}%`, inr(r.saved)],
            ['Cost of WhatsApp confirmations', inr(r.messages)],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 border-b border-white/15 py-3.5">
              <dt className="text-white/85">{k}</dt>
              <dd className="font-semibold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 flex items-baseline justify-between gap-4 text-lg font-bold text-lime-300">
          Net saving a month <span className="font-display text-2xl tabular-nums">{inr(r.net)}</span>
        </p>
        <p className="mt-auto pt-6 text-[13px] leading-relaxed text-white/75">One utility message per COD order at ₹{utility}. This is an estimate, not a promise: your results depend on your customers and products.</p>
      </div>
    </div>
  );
}
