import { Check, Code2, QrCode, X } from 'lucide-react';
import { BrandIcon } from '@/components/landing/brand-icon';

/* A glimpse of what each free tool makes. Decorative, example data only. */

const card = 'w-full max-w-[17rem] rounded-2xl bg-white p-3.5 text-[13.5px] leading-snug text-foreground shadow-card';

const previews: Record<string, React.ReactNode> = {
  'whatsapp-link-generator': (
    <div className="flex w-full max-w-md items-center gap-3 rounded-full bg-white py-2.5 pl-5 pr-2.5 shadow-card">
      <span className="min-w-0 flex-1 truncate font-mono text-[14px]">wa.me/91XXXXXXXXXX?text=Hi</span>
      <span className="rounded-full bg-brand-700 px-4 py-2 text-[13.5px] font-semibold text-white">Copy link</span>
    </div>
  ),
  'whatsapp-qr-code-generator': (
    <span className="grid h-32 w-32 place-items-center rounded-2xl bg-white shadow-card">
      <QrCode className="h-24 w-24 text-forest" strokeWidth={1.5} />
    </span>
  ),
  'whatsapp-text-formatter': (
    <div className={card}>
      <p className="font-mono text-[12.5px] text-ink-600">*Sale* ends _tonight_</p>
      <p className="mt-2.5 border-t border-border pt-2.5 text-[16px]">
        <strong>Sale</strong> ends <em>tonight</em>
      </p>
    </div>
  ),
  'whatsapp-pricing-calculator': (
    <div className={card}>
      {[['Marketing', '₹0.9999'], ['Utility', '₹0.145'], ['Authentication', '₹0.145']].map(([k, v]) => (
        <p key={k} className="flex justify-between border-b border-border py-1.5 last:border-0">
          <span className="text-ink-600">{k}</span>
          <span className="font-semibold tabular-nums">{v}</span>
        </p>
      ))}
    </div>
  ),
  'whatsapp-chat-button': (
    <div className="relative h-32 w-full max-w-[17rem] rounded-2xl bg-white p-3.5 shadow-card">
      <span className="flex items-center gap-1.5 text-[12.5px] text-ink-600">
        <Code2 className="h-4 w-4" /> yourwebsite.com
      </span>
      <span className="absolute bottom-3.5 right-3.5 flex items-center gap-2 rounded-full bg-[#0B7A3E] py-2 pl-2.5 pr-4 text-[13.5px] font-semibold text-white">
        <BrandIcon slug="whatsapp" color="#fff" className="h-5 w-5" /> Chat with us
      </span>
    </div>
  ),
  'whatsapp-template-builder': (
    <div className={card}>
      <p>Hi {'{{1}}'}, your order {'{{2}}'} has shipped.</p>
      <p className="mt-2.5 flex items-center gap-1.5 border-t border-border pt-2.5 font-semibold text-brand-700">
        <Check className="h-4 w-4" strokeWidth={3} /> No rejection risks found
      </p>
    </div>
  ),
  'bulk-whatsapp-link-generator': (
    <div className={card}>
      {['Rahul', 'Ananya', 'Vikram'].map((n) => (
        <p key={n} className="flex items-center justify-between gap-3 border-b border-border py-1.5 last:border-0">
          <span className="font-semibold">{n}</span>
          <span className="truncate font-mono text-[12.5px] text-brand-700">wa.me/91…</span>
        </p>
      ))}
    </div>
  ),
  'whatsapp-number-formatter': (
    <div className={card}>
      <p className="flex items-center gap-2 text-ink-600 line-through">
        <X className="h-4 w-4 shrink-0 text-red-600" /> 098765-43210
      </p>
      <p className="mt-2 flex items-center gap-2 text-[15px] font-semibold tabular-nums">
        <Check className="h-4 w-4 shrink-0 text-brand-700" strokeWidth={3} /> +91 98765 43210
      </p>
    </div>
  ),
  'whatsapp-broadcast-roi-calculator': (
    <div className={card}>
      {[['Messages', 'w-full', 'bg-brand-200'], ['Clicks', 'w-3/5', 'bg-brand-400'], ['Orders', 'w-1/4', 'bg-brand-700']].map(([k, w, c]) => (
        <p key={k} className="py-1">
          <span className="text-[12.5px] text-ink-600">{k}</span>
          <span className={`mt-1 block h-2.5 rounded-full ${w} ${c}`} />
        </p>
      ))}
    </div>
  ),
  'whatsapp-business-message-templates': (
    <div className="flex w-full max-w-lg flex-col gap-2 text-[14px] leading-snug sm:flex-row sm:items-start">
      <p className="flex-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-card">Welcome! How can we help you today?</p>
      <p className="flex-1 rounded-2xl rounded-br-md bg-[#D9FDD3] px-4 py-3 text-[#111B21] shadow-card">We’re closed right now and will reply at 9 am.</p>
    </div>
  ),
};

export const ToolPreview = ({ slug }: { slug: string }) => previews[slug] ?? null;
