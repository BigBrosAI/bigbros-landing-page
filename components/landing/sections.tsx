import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { ButtonLink, Container, SmartLink } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { ChristmasPanel } from '@/components/site/christmas';
import { SoloPhoto, TeamPhoto } from '@/components/landing/people';
import { photos, photoSrc } from '@/lib/photos';
import { IntegrationHub } from '@/components/landing/integrations-demo';
import { siteConfig } from '@/lib/site';
import { products } from '@/lib/catalog';
import { ProductCard } from '@/components/landing/product-card';
import { PlanCards } from '@/components/pricing/plan-cards';
import { cn } from '@/lib/utils';
import { Kicker } from '@/components/landing/kicker';
import { DashboardShowcase } from '@/components/landing/dashboard-showcase';

/* ---------- shared bits ---------- */

function Heading({ children, className, light }: { children: React.ReactNode; className?: string; light?: boolean }) {
  return (
    <h2
      className={cn(
        'mt-5 text-[2.1rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl',
        light ? 'text-white' : 'text-foreground',
        className
      )}
    >
      {children}
    </h2>
  );
}

/* ---------- dashboard showcase ---------- */

export function DashboardSection() {
  return (
    <section id="dashboard" className="relative scroll-mt-24 overflow-hidden pb-8 pt-24 sm:pt-32">
      <div aria-hidden className="bg-mesh absolute inset-x-0 top-0 h-[38rem] opacity-70" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Kicker className="justify-center">Inside the dashboard</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <Heading>
              One dashboard for every conversation <span className="text-muted-foreground">— from first hello to paid order.</span>
            </Heading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-600">
              Live chat, campaigns, templates and chatbot flows — the same screens your team uses every day.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12} y={40} className="mt-12">
          <DashboardShowcase />
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- integrations ---------- */

export function IntegrationsSection() {
  return (
    <section id="integrations" className="mint-band relative scroll-mt-16 overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="bg-lines absolute inset-0" />
      <Container className="relative">
        <div className="max-w-2xl">
          <Reveal>
            <Kicker>Integrations &amp; payments</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <Heading>
              Plugged into your store, your sheets <span className="text-brand-700">and your ads.</span>
            </Heading>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Connect Shopify, WooCommerce and Google Sheets in a few clicks, capture leads from Meta click-to-WhatsApp
              ads, follow up by email and collect payments with WhatsApp Pay — without leaving the chat.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.12} y={40} className="mt-14">
          <IntegrationHub />
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- all products ---------- */

export function ProductShowcase() {
  return (
    <section className="border-t border-border bg-card/50 py-24 sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <Kicker>All products</Kicker>
            </Reveal>
            <Reveal delay={0.05}>
              <Heading>Ten products. One platform. One bill.</Heading>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ButtonLink href="/products" variant="outline" arrow className="rounded-full">
              Explore all products
            </ButtonLink>
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.05} className={cn(i < 2 && 'lg:col-span-2')}>
              <ProductCard p={p} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- pricing preview ---------- */

export function PricingPreview() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Kicker className="justify-center">Pricing</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <Heading>Start free. Upgrade when the chats pile up.</Heading>
          </Reveal>
        </div>
        <div className="mt-12">
          <PlanCards compact />
        </div>
        <Reveal className="mt-8 text-center">
          <SmartLink href="/pricing" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-800 hover:underline">
            Compare every feature and country-wise message rates <ArrowUpRight className="h-4 w-4" />
          </SmartLink>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- closing CTA ---------- */

/**
 * Closing banner in three looks, so neighbouring pages don't all end on the same picture.
 * team: cut-out group on mint. street: full photo. solo: one person on dark green.
 */
export function ClosingCta({ look = 'team' }: { look?: 'team' | 'street' | 'solo' }) {
  const dark = look !== 'team';
  const copy = (
    <>
      <h2 className={cn('text-[2.1rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl', dark && 'text-white')}>
        Your customers are already on WhatsApp. <span className={dark ? 'text-lime-300' : 'text-brand-700'}>Meet them there.</span>
      </h2>
      <p className={cn('mx-auto mt-5 max-w-lg text-lg leading-relaxed lg:mx-0', dark ? 'text-white/85' : 'text-ink-600')}>
        Create a free workspace, connect your number and send your first approved campaign today.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
        <ButtonLink href={siteConfig.links.signup} size="xl" arrow className={cn('w-full rounded-full px-8 sm:w-auto', dark && 'bg-lime-300 text-forest hover:bg-lime-200')}>
          Start free
        </ButtonLink>
        <ButtonLink
          href={siteConfig.links.bookDemo}
          size="xl"
          variant="outline"
          className={cn('w-full rounded-full px-8 sm:w-auto', dark && 'border-transparent bg-white text-forest hover:bg-brand-50')}
        >
          Talk to us
        </ButtonLink>
      </div>
    </>
  );
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal y={30}>
          {look === 'team' && (
            <div className="mint-panel relative overflow-hidden rounded-[2rem]">
              <div aria-hidden className="bg-lines absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,#000_10%,transparent_100%)]" />
              <ChristmasPanel />
              <div className="relative grid gap-12 px-6 pt-16 sm:gap-24 sm:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-10 lg:pl-16 lg:pr-12 lg:pt-32">
                <div className="text-center lg:self-center lg:pb-28 lg:text-left">{copy}</div>
                <TeamPhoto className="mx-auto w-full max-w-[34rem]" />
              </div>
            </div>
          )}
          {look === 'street' && (
            <div className="relative overflow-hidden rounded-[2rem] bg-forest">
              <Image
                src={photoSrc('street')}
                alt=""
                width={photos.street.width}
                height={photos.street.height}
                unoptimized
                className="h-64 w-full object-cover sm:h-96 lg:absolute lg:inset-0 lg:h-full"
                style={{ objectPosition: photos.street.focus }}
              />
              <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-forest from-25% via-forest/80 via-50% to-transparent to-75% lg:block" />
              <div className="relative px-6 py-12 text-center sm:px-12 lg:max-w-[40rem] lg:py-28 lg:pl-16 lg:text-left">{copy}</div>
            </div>
          )}
          {look === 'solo' && (
            <div className="relative overflow-hidden rounded-[2rem] bg-forest">
              <div className="relative grid px-6 pt-14 sm:px-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-10 lg:pl-16 lg:pr-12 lg:pt-20">
                <div className="text-center lg:self-center lg:pb-20 lg:text-left">{copy}</div>
                <SoloPhoto className="mx-auto mt-14 h-72 w-full max-w-sm lg:mt-0 lg:h-[25rem]" />
              </div>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
