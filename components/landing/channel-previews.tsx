import { Check, CheckCheck, ShieldCheck } from 'lucide-react';

/*
 * What a message could look like on each channel that is still in the works. Example content only,
 * and decorative: the card beside it describes the channel.
 */

function SmsPreview() {
  return (
    <div className="w-full max-w-[16.5rem]">
      <p className="mb-2 text-center text-[11.5px] text-ink-600">Text message</p>
      <p className="rounded-[1.1rem] rounded-bl-md bg-white px-3.5 py-2.5 text-[14px] leading-snug text-foreground shadow-card">
        <span className="font-semibold">482 913</span> is your Hearth &amp; Loom code. It expires in 10 minutes.
      </p>
      <p className="mt-2 flex items-center gap-1 pl-1 text-[11.5px] text-ink-600">
        <CheckCheck className="h-3.5 w-3.5 text-brand-600" /> Delivered
      </p>
    </div>
  );
}

function RcsPreview() {
  return (
    <div className="w-full max-w-[16.5rem]">
      <div className="overflow-hidden rounded-[1.1rem] bg-white shadow-card">
        <p className="flex items-center gap-1.5 border-b border-border px-3.5 py-2 text-[12.5px] font-semibold text-foreground">
          Hearth &amp; Loom <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
        </p>
        <div className="px-3.5 py-2.5">
          <p className="text-[14px] font-semibold leading-snug text-foreground">Your order is out for delivery</p>
          <p className="mt-0.5 text-[12.5px] text-ink-600">Arriving today by 6 pm</p>
        </div>
      </div>
      <p className="mt-2 flex gap-1.5">
        {['Track order', 'Reschedule'].map((x) => (
          <span key={x} className="rounded-full border border-brand-300 bg-white px-3 py-1 text-[12.5px] font-semibold text-brand-800">{x}</span>
        ))}
      </p>
    </div>
  );
}

function InstagramPreview() {
  return (
    <div className="flex w-full max-w-[16.5rem] flex-col gap-2 text-[14px] leading-snug">
      <p className="max-w-[85%] self-start rounded-[1.1rem] rounded-bl-md bg-white px-3.5 py-2 text-foreground shadow-card">Price for the blue kurta?</p>
      <p className="max-w-[85%] self-end rounded-[1.1rem] rounded-br-md bg-[#C9304F] px-3.5 py-2 text-white">It’s ₹1,299 with free delivery. Shall I send the link?</p>
      <p className="flex items-center gap-1 self-end text-[11.5px] text-ink-600">
        <Check className="h-3.5 w-3.5" /> Automatic reply
      </p>
    </div>
  );
}

const previews: Record<string, () => React.ReactElement> = { sms: SmsPreview, rcs: RcsPreview, instagram: InstagramPreview };

export function ChannelPreview({ id }: { id: string }) {
  const Preview = previews[id];
  return Preview ? <Preview /> : null;
}
