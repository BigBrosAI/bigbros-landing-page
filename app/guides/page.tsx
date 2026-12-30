import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Container, JsonLd } from '@/components/site/primitives';
import { PageHero } from '@/components/site/page-hero';
import { Reveal } from '@/components/site/reveal';
import { ClosingCta } from '@/components/landing/sections';
import { guides } from '@/lib/guides';
import { CategoryIcon } from '@/components/blog/category-icon';
import { hubLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'WhatsApp for Business Guides: Pricing, Chatbots, Templates & Broadcasts',
  description:
    'Practical guides to the WhatsApp Business API for Indian businesses: pricing, app vs API, building chatbots, template approval, broadcasts and abandoned cart recovery.',
  path: '/guides',
});

const [lead, ...rest] = guides;

export default function GuidesIndex() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Guides', description: String(metadata.description), path: '/guides', items: guides.map((g) => [g.title, `/guides/${g.slug}`]) })} />
        <PageHero
          kicker="Guides"
          title={
            <>
              Learn WhatsApp for business, <span className="text-gradient-brand">the practical way</span>.
            </>
          }
          subtitle="Plain-English guides on pricing, chatbots, templates and campaigns, written for Indian businesses."
          tight
        />
        <section className="pb-20">
          <Container>
            <Reveal>
              <Link href={`/guides/${lead.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-forest text-white lg:grid-cols-[1.15fr_1fr]">
                <span className="flex flex-col p-7 sm:p-12">
                  <span className="text-sm font-semibold text-lime-300">{lead.category}</span>
                  <h2 className="mt-4 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[2.5rem]">{lead.title}</h2>
                  <span className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-white/85">{lead.description}</span>
                  <span className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-lime-300 px-6 text-[15px] font-semibold text-forest transition-colors group-hover:bg-lime-200">
                    Read the guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-4 text-sm text-white/75">{lead.readMins} min read</span>
                </span>
                <span className="m-3 mt-0 flex flex-col justify-center rounded-[1.5rem] bg-white p-7 text-foreground sm:p-9 lg:ml-0 lg:mt-3">
                  <span className="font-display text-xl font-bold tracking-tight">The short version</span>
                  <ul className="mt-5 space-y-4">
                    {lead.takeaways.map((x) => (
                      <li key={x} className="flex items-start gap-3 text-[15.5px] leading-relaxed">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-brand-700" strokeWidth={3} />
                        {x}
                      </li>
                    ))}
                  </ul>
                </span>
              </Link>
            </Reveal>
            <ul className="mt-8 border-t border-border sm:mt-12">
              {rest.map((g) => (
                <Reveal as="li" key={g.slug} className="border-b border-border">
                  <Link href={`/guides/${g.slug}`} className="group grid gap-x-8 gap-y-3 py-7 sm:py-9 lg:grid-cols-[13rem_1fr_auto] lg:items-center">
                    <span className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-800">
                        <CategoryIcon category={g.category} className="h-5 w-5" />
                      </span>
                      <span className="leading-tight">
                        <span className="block text-sm font-semibold text-brand-800">{g.category}</span>
                        <span className="mt-0.5 block text-[13px] text-ink-600">{g.readMins} min read</span>
                      </span>
                    </span>
                    <span>
                      <h2 className="max-w-2xl text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-brand-800 sm:text-2xl">{g.title}</h2>
                      <span className="mt-2 block max-w-2xl text-[15.5px] leading-relaxed text-ink-600">{g.description}</span>
                    </span>
                    <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-brand-100 text-brand-800 transition-colors group-hover:bg-brand-700 group-hover:text-white max-lg:hidden">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
        <ClosingCta look="solo" />
      </main>
      <Footer />
    </>
  );
}
