import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PageHero } from '@/components/site/page-hero';
import { Container, JsonLd } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { ToolPreview } from '@/components/landing/tool-previews';
import { ClosingCta } from '@/components/landing/sections';
import { hubLd, pageMetadata } from '@/lib/seo';
import { tools } from '@/lib/tools';
import { cn } from '@/lib/utils';

const tints = ['bg-brand-100', 'bg-amber-100', 'bg-lime-200/60', 'bg-rose-100'];

export const metadata = pageMetadata({
  title: 'Free WhatsApp Tools for Business — 10 Tools, No Signup',
  description: 'Free WhatsApp tools: link and QR code generators, template builder, bulk links, contact list cleaner, text formatter, pricing and ROI calculators, chat button and message templates.',
  path: '/tools',
});

export default function ToolsPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Free WhatsApp tools', description: String(metadata.description), path: '/tools', items: tools.map((t) => [t.name, `/tools/${t.slug}`]) })} />
        <PageHero scene="tools" kicker="Free tools" title="Free WhatsApp tools for your business." subtitle="No signup, no cost. Create chat links and QR codes, build and check templates, clean contact lists, estimate costs and ROI, and add WhatsApp to your website." tight />
        <section className="pb-24">
          <Container>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((t, i) => (
                <Reveal as="li" key={t.slug} delay={(i % 3) * 0.06} className={i === 0 || i === tools.length - 1 ? 'lg:col-span-2' : ''}>
                  <Link href={`/tools/${t.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-border bg-card transition-shadow duration-300 hover:shadow-lift">
                    <span aria-hidden className={cn('flex h-48 shrink-0 items-center justify-center px-6', tints[i % tints.length])}>
                      <ToolPreview slug={t.slug} />
                    </span>
                    <span className="flex flex-1 items-start gap-4 p-6">
                      <span className="flex-1">
                        <h2 className="text-lg font-bold leading-snug tracking-tight">{t.name}</h2>
                        <span className="mt-1.5 block text-[15px] leading-relaxed text-ink-600">{t.short}</span>
                      </span>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-800 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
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
