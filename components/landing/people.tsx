import Image from 'next/image';
import { ArrowUpRight, Check, CheckCheck, Send } from 'lucide-react';
import { Container, SmartLink } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { Kicker } from '@/components/landing/kicker';
import { cn } from '@/lib/utils';

/*
 * The people here are generated, not customers. Never pair these photos with a testimonial, a name or a result.
 */

/** A small product card laid over a photo. Decorative: the copy beside it says the same thing. */
export function Chip({ icon, title, text, className }: { icon: React.ReactNode; title: string; text: string; className?: string }) {
  return (
    <span aria-hidden className={cn('absolute flex items-center gap-2.5 rounded-2xl bg-white py-2.5 pl-2.5 pr-4 text-left shadow-[0_12px_32px_-10px_rgba(11,46,35,0.3)]', className)}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-700 text-white [&_svg]:h-[18px] [&_svg]:w-[18px]">{icon}</span>
      <span className="whitespace-nowrap leading-tight">
        <span className="block text-sm font-bold text-foreground">{title}</span>
        <span className="mt-0.5 block text-[12.5px] text-ink-600">{text}</span>
      </span>
    </span>
  );
}

const roles = [
  {
    title: 'For owners',
    body: 'Announce a sale, answer the replies and take the payment, all in one chat.',
    href: '/products/whatsapp-broadcast',
    link: 'See broadcasts',
    photo: { src: '/images/people/owner.webp', width: 573, height: 1100 },
    panel: 'bg-brand-100',
    disc: 'bg-lime-300/80',
    chip: { icon: <Send />, title: 'Campaign sent', text: 'Weekend sale' },
  },
  {
    title: 'For support teams',
    body: 'Every chat in one shared inbox, so the right person replies while the customer is still there.',
    href: '/products/live-chat',
    link: 'See live chat',
    photo: { src: '/images/people/shopkeeper.webp', width: 624, height: 1100 },
    panel: 'bg-lime-200/70',
    disc: 'bg-brand-300/60',
    chip: { icon: <CheckCheck />, title: 'Reply sent', text: 'Arriving today' },
  },
  {
    title: 'For marketers',
    body: 'Build a chatbot flow once. It answers the routine questions and hands over the rest.',
    href: '/products/chatbot-builder',
    link: 'See the flow builder',
    photo: { src: '/images/people/marketer.webp', width: 772, height: 1100 },
    panel: 'bg-amber-100',
    disc: 'bg-amber-200',
    chip: { icon: <Check strokeWidth={3} />, title: 'Flow is live', text: 'Pricing enquiries' },
  },
];

export function PeopleSection() {
  return (
    <section aria-labelledby="people-heading" className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Kicker className="justify-center">Who it’s for</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="people-heading" className="mt-5 text-[2.1rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              Made for the people <span className="text-brand-700">behind every reply.</span>
            </h2>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:mt-14 lg:grid-cols-3">
          {roles.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.06}>
              <SmartLink
                href={r.href}
                className={cn('group flex h-full flex-col overflow-hidden rounded-[2rem] sm:max-lg:flex-row sm:max-lg:items-stretch', r.panel)}
              >
                <span className="block p-7 pb-0 sm:max-lg:w-1/2 sm:max-lg:self-center sm:max-lg:pb-7 xl:p-8 xl:pb-0">
                  <span className="block font-display text-2xl font-bold tracking-tight text-foreground">{r.title}</span>
                  <span className="mt-2.5 block text-[15.5px] leading-relaxed text-ink-600">{r.body}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800">
                    {r.link}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
                <span className="relative mt-auto block h-[22rem] overflow-hidden sm:max-lg:w-1/2">
                  <span aria-hidden className={cn('absolute left-1/2 top-16 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full', r.disc)} />
                  <Image
                    {...r.photo}
                    alt=""
                    unoptimized
                    className="absolute left-1/2 top-6 h-[27rem] w-auto max-w-none -translate-x-1/2 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                  <Chip {...r.chip} className="bottom-6 left-6" />
                </span>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Team photo for the closing banner. Stands on the bottom edge of its parent. */
export function TeamPhoto({ className }: { className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div aria-hidden className="absolute bottom-[-12%] left-1/2 aspect-square w-[82%] -translate-x-1/2 rounded-full bg-brand-200/80" />
      <div aria-hidden className="absolute bottom-[-6%] left-1/2 aspect-square w-[66%] -translate-x-1/2 rounded-full bg-lime-300/70" />
      <Image src="/images/people/team.webp" alt="" width={1400} height={1230} unoptimized className="relative -mb-[8%] h-auto w-full" />
      <Chip icon={<CheckCheck />} title="Chat resolved" text="Shared inbox" className="right-0 top-[-13%] max-sm:hidden" />
    </div>
  );
}

/** One person for the dark closing banner. The head rises above the disc. */
export function SoloPhoto({ className }: { className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div aria-hidden className="absolute left-1/2 top-[14%] aspect-square w-[88%] -translate-x-1/2 rounded-full bg-brand-600" />
      <div className="absolute inset-0 overflow-hidden">
        <Image src="/images/people/marketer-dark.webp" alt="" width={772} height={1100} unoptimized className="absolute left-1/2 top-0 h-[135%] w-auto max-w-none -translate-x-1/2" />
      </div>
      <Chip icon={<Check strokeWidth={3} />} title="Flow is live" text="Answering now" className="bottom-6 left-0" />
    </div>
  );
}
