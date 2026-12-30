import type { Metadata } from 'next';
import { ArrowUpRight, Bell, Check } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PageHero } from '@/components/site/page-hero';
import { ButtonLink, Container, JsonLd, SmartLink } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { BrandTile } from '@/components/landing/brand-icon';
import { ChannelPreview } from '@/components/landing/channel-previews';
import { HeroPhone } from '@/components/landing/hero-phone';
import { Kicker } from '@/components/landing/kicker';
import { EmailVisual } from '@/components/landing/product-visuals';
import { ClosingCta } from '@/components/landing/sections';
import { channels, type Channel } from '@/lib/catalog';
import { siteConfig } from '@/lib/site';
import { hubLd, pageMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: 'Channels — WhatsApp, Email, SMS, RCS & Instagram',
  description:
    'BigBrosAI brings WhatsApp and Email together in one dashboard today, with SMS, RCS and Instagram DM on the way.',
  path: '/channels',
});

const byId = Object.fromEntries(channels.map((c) => [c.id, c])) as Record<string, Channel>;
const upcoming = channels.filter((c) => c.status === 'Soon');

/** Product page behind each WhatsApp feature. */
const whatsappLinks: Record<string, string> = {
  'Template broadcasting': '/products/whatsapp-broadcast',
  'AI chatbot & flow builder': '/products/chatbot-builder',
  'WhatsApp Pay': '/products/whatsapp-payments',
  'Green tick verification': '/products/whatsapp-business-api',
  'Click-to-WhatsApp ads': '/products/click-to-whatsapp-ads',
  'Multi-agent shared inbox': '/products/live-chat',
};

function ChannelTile({ channel, size = 56 }: { channel: Channel; size?: number }) {
  if (channel.brand) return <BrandTile slug={channel.brand} size={size} />;
  return (
    <span className="flex shrink-0 items-center justify-center bg-white text-brand-700 shadow-sm ring-1 ring-black/5" style={{ width: size, height: size, borderRadius: size * 0.28 }}>
      <channel.icon className="h-1/2 w-1/2" />
    </span>
  );
}

function LiveHeading({ channel, dark }: { channel: Channel; dark?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <ChannelTile channel={channel} />
      <div>
        <h2 className={cn('text-3xl font-bold leading-none tracking-[-0.03em] sm:text-[2.6rem]', dark && 'text-white')}>{channel.name}</h2>
        <p className={cn('mt-2 flex items-center gap-1.5 text-[13px] font-semibold', dark ? 'text-lime-300' : 'text-brand-800')}>
          <span className={cn('h-1.5 w-1.5 rounded-full', dark ? 'bg-lime-300' : 'bg-brand-600')} />
          Live now
        </p>
      </div>
    </div>
  );
}

function WhatsAppPanel() {
  const c = byId.whatsapp;
  return (
    <Reveal id={c.id} className="mint-panel scroll-mt-28 overflow-hidden rounded-[2rem]">
      <div className="grid gap-12 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 lg:px-16">
        <div>
          <LiveHeading channel={c} />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-600">{c.body}</p>
          <ul className="mt-7 grid border-t border-brand-200 sm:grid-cols-2 sm:gap-x-8">
            {c.features.map((f) => (
              <li key={f} className="border-b border-brand-200">
                <SmartLink href={whatsappLinks[f] ?? c.href!} className="group flex min-h-[3.25rem] items-center justify-between gap-3 text-[15px] font-semibold transition-colors hover:text-brand-800">
                  {f}
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-700 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </SmartLink>
              </li>
            ))}
          </ul>
          <ButtonLink href={c.href!} size="lg" arrow className="mt-9 w-full rounded-full px-7 sm:w-auto">
            Get started with WhatsApp
          </ButtonLink>
        </div>
        <div className="flex justify-center">
          <HeroPhone showEvents={false} />
        </div>
      </div>
    </Reveal>
  );
}

function EmailPanel() {
  const c = byId.email;
  return (
    <Reveal id={c.id} className="scroll-mt-28 overflow-hidden rounded-[2rem] bg-forest">
      <div className="grid gap-12 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-16 lg:py-16">
        <div className="min-w-0 max-lg:order-last">
          <EmailVisual />
        </div>
        <div>
          <LiveHeading channel={c} dark />
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">{c.body}</p>
          <ul className="mt-7 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {c.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-[15px] font-medium text-white">
                <Check className="mt-[3px] h-4 w-4 shrink-0 text-lime-300" strokeWidth={3} />
                {f}
              </li>
            ))}
          </ul>
          <ButtonLink href={c.href!} size="lg" arrow className="mt-9 w-full rounded-full bg-lime-300 px-7 text-forest hover:bg-lime-200 sm:w-auto">
            Get started with Email
          </ButtonLink>
        </div>
      </div>
    </Reveal>
  );
}

const previewBg: Record<string, string> = { sms: 'bg-amber-100', rcs: 'bg-brand-100', instagram: 'bg-rose-100' };

function UpcomingCard({ channel: c, delay }: { channel: Channel; delay: number }) {
  return (
    <Reveal as="li" id={c.id} delay={delay} className="flex scroll-mt-28 flex-col overflow-hidden rounded-[2rem] border border-border bg-card md:max-lg:flex-row">
      <div aria-hidden className={cn('flex h-56 shrink-0 items-center justify-center px-6 md:max-lg:h-auto md:max-lg:w-[42%]', previewBg[c.id])}>
        <ChannelPreview id={c.id} />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <ChannelTile channel={c} size={40} />
          <h3 className="text-xl font-bold tracking-tight">{c.name}</h3>
        </div>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-600">{c.body}</p>
        <ul className="mb-7 mt-5 space-y-2 text-[14.5px] font-medium">
          {c.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
              {f}
            </li>
          ))}
        </ul>
        <ButtonLink href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Notify me: ${c.name}`)}`} variant="outline" className="mt-auto h-11 w-full rounded-full" aria-label={`Get notified when ${c.name} launches`}>
          <Bell className="h-4 w-4" /> Get notified
        </ButtonLink>
      </div>
    </Reveal>
  );
}

export default function ChannelsPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Channels', description: String(metadata.description), path: '/channels', type: 'WebPage' })} />
        <PageHero
          scene="channels"
          kicker="Channels"
          title={
            <>
              Meet customers <span className="text-gradient-brand">wherever they are</span>.
            </>
          }
          subtitle="WhatsApp and Email are live today, all from one dashboard and one contact list. SMS, RCS and Instagram DM are coming next."
        >
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.links.signup} size="xl" arrow className="w-full rounded-full px-8 sm:w-auto">
              Start free
            </ButtonLink>
            <ButtonLink href="#coming-next" size="xl" variant="outline" className="w-full rounded-full px-8 sm:w-auto">
              See what’s next
            </ButtonLink>
          </div>
        </PageHero>

        <section aria-label="Live channels" className="pt-5 sm:pt-8">
          <Container className="space-y-5 sm:space-y-8">
            <WhatsAppPanel />
            <EmailPanel />
          </Container>
        </section>

        <section id="coming-next" aria-labelledby="coming-next-heading" className="scroll-mt-16 pt-24 sm:pt-32">
          <Container>
            <Reveal className="max-w-2xl">
              <Kicker>Coming next</Kicker>
              <h2 id="coming-next-heading" className="mt-5 text-[2.1rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
                Three more channels <span className="text-brand-700">on the way.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-600">These aren’t available yet. Leave us a note and we’ll email you when one launches.</p>
            </Reveal>
            <ul className="mt-12 grid gap-5 lg:grid-cols-3">
              {upcoming.map((c, i) => (
                <UpcomingCard key={c.id} channel={c} delay={i * 0.06} />
              ))}
            </ul>
          </Container>
        </section>
        <ClosingCta look="street" />
      </main>
      <Footer />
    </>
  );
}
