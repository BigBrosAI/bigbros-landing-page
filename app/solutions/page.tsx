import type { Metadata } from 'next';
import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Container, JsonLd } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { PageHero } from '@/components/site/page-hero';
import { ClosingCta } from '@/components/landing/sections';
import { IndustryCards } from '@/components/landing/photo-card';
import { solutions } from '@/lib/solutions';
import { hubLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'WhatsApp Business Solutions by Industry',
  description:
    'WhatsApp automation for clinics, coaching institutes, real estate, restaurants and e-commerce: booking bots, lead qualification, reminders and broadcasts.',
  path: '/solutions',
});

export default function SolutionsIndex() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Solutions', description: String(metadata.description), path: '/solutions', items: solutions.map((s) => [s.name, `/solutions/${s.slug}`]) })} />
        <PageHero
          kicker="Solutions"
          title="WhatsApp, set up for your kind of business"
          subtitle="Ready-made flows and ideas for the businesses we work with most. Start from one and change anything."
          tight
        />
        <section className="pb-20">
          <Container>
            <IndustryCards heading="h2" />
            <Reveal className="mt-20 sm:mt-28">
              <h2 className="max-w-2xl text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.6rem]">What can your business do on WhatsApp?</h2>
            </Reveal>
            <dl className="mt-10 border-t border-border">
              {solutions.map((s) => (
                <div key={s.slug} className="grid gap-x-12 gap-y-4 border-b border-border py-8 lg:grid-cols-[1fr_2fr]">
                  <dt>
                    <Link href={`/solutions/${s.slug}`} className="text-xl font-bold tracking-tight hover:text-brand-800">{s.name}</Link>
                  </dt>
                  <dd>
                    <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                      {s.useCases.map((u) => (
                        <li key={u.title} className="text-[15.5px] leading-relaxed text-ink-600">
                          <span className="block font-semibold text-foreground">{u.title}</span>
                          {u.body}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
