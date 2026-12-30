import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ButtonLink, Container, JsonLd } from '@/components/site/primitives';
import { PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { ClosingCta } from '@/components/landing/sections';
import { competitors, us, type Competitor } from '@/lib/compare';
import { hubLd, pageMetadata } from '@/lib/seo';
import { cn } from '@/lib/utils';

export const metadata: Metadata = pageMetadata({
  title: 'Compare WhatsApp Business API Platforms in India',
  description:
    'BigBrosAI compared with Wati, Interakt, AiSensy, Gallabox and DoubleTick: free plans, listed prices and WhatsApp marketing message rates in India.',
  path: '/compare',
});

const cols = 'gap-x-8 gap-y-4 px-6 sm:px-8 sm:max-lg:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1.5fr_1.2fr_auto] lg:items-center';
const themOn = (c: Competitor, label: string) => c.rows.find((r) => r.label === label)?.them ?? 'Not compared';

function Cell({ label, dark, children }: { label: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <div className="text-[15.5px] leading-snug">
      <span className={cn('mb-0.5 block text-[13px] lg:hidden', dark ? 'text-white/75' : 'text-ink-600')}>{label}</span>
      {children}
    </div>
  );
}

export default function CompareIndex() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Compare', description: String(metadata.description), path: '/compare', items: competitors.map((c) => [`BigBrosAI vs ${c.name}`, `/compare/${c.slug}`]) })} />
        <PageHero
          kicker="Compare"
          title="How BigBrosAI compares"
          subtitle="Honest, side-by-side comparisons with other WhatsApp Business API platforms, using each vendor’s public pricing."
          tight
        />
        <section className="pb-20">
          <Container>
            <Reveal className="overflow-hidden rounded-[2rem] border border-border bg-card">
              <div className={cn(cols, 'hidden border-b border-border py-4 text-sm font-semibold text-ink-600 lg:grid')}>
                <span>Platform</span>
                <span>Free plan</span>
                <span>Listed price</span>
                <span>Marketing message, India</span>
                <span className="w-36" />
              </div>
              <div className={cn(cols, 'grid bg-forest py-7 text-white')}>
                <h2 className="font-display text-xl font-bold text-white">BigBrosAI</h2>
                <Cell label="Free plan" dark>{us.freePlan}</Cell>
                <Cell label="Listed price" dark>{us.entry}</Cell>
                <Cell label="Marketing message, India" dark>{us.marketing}</Cell>
                <ButtonLink href="/pricing" className="h-11 w-full rounded-full bg-lime-300 text-forest hover:bg-lime-200 lg:w-36">See pricing</ButtonLink>
              </div>
              <ul>
                {competitors.map((c) => {
                  const entry = c.rows.find((r) => r.label.startsWith('Entry'));
                  return (
                    <li key={c.slug} className={cn(cols, 'group relative grid border-t border-border py-7 transition-colors hover:bg-brand-50/60')}>
                      <h2 className="font-display text-xl font-bold">
                        <Link href={`/compare/${c.slug}`} className="after:absolute after:inset-0">
                          <span className="sr-only">BigBrosAI vs </span>{c.name}
                        </Link>
                      </h2>
                      <Cell label="Free plan">{themOn(c, 'Free plan')}</Cell>
                      <Cell label="Listed price">
                        {entry?.them ?? 'Not compared'}
                        {entry && entry.label !== 'Entry paid plan' && <span className="block text-sm text-ink-600">{entry.label}</span>}
                      </Cell>
                      <Cell label="Marketing message, India">{themOn(c, 'Marketing message, India')}</Cell>
                      <span aria-hidden className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 lg:w-36">
                        Full comparison <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-ink-600">
              Details come from each vendor’s public pricing page, checked on {competitors[0].checkedOn}. Prices change, so check their page for the latest. BigBrosAI prices exclude GST.
            </p>

            <Reveal className="mt-20 sm:mt-28">
              <h2 className="max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.6rem]">Which one suits you?</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-600">We’re not the best choice for everyone. Here’s when another platform may fit better.</p>
            </Reveal>
            <dl className="mt-10 grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
              {competitors.map((c) => (
                <div key={c.slug} className="border-b border-border py-6">
                  <dt className="text-lg font-bold tracking-tight">{c.name}</dt>
                  <dd className="mt-1.5 text-[15.5px] leading-relaxed text-ink-600">{c.bestFor.them}</dd>
                </div>
              ))}
              <div className="border-b border-border py-6">
                <dt className="text-lg font-bold tracking-tight text-brand-800">BigBrosAI</dt>
                <dd className="mt-1.5 text-[15.5px] leading-relaxed text-ink-600">{competitors[0].bestFor.us}</dd>
              </div>
            </dl>
          </Container>
        </section>
        <ClosingCta look="solo" />
      </main>
      <Footer />
    </>
  );
}
