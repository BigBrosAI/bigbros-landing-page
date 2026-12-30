import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, PencilLine } from 'lucide-react';
import { ProductGlyph } from '@/components/landing/product-card';
import { getProduct } from '@/lib/catalog';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ButtonLink, Container, JsonLd } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { FlowStack } from '@/components/site/flow-graphic';
import { Kicker } from '@/components/landing/kicker';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { tools, type Tool } from '@/lib/tools';
import { breadcrumbLd } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';

/** Page frame for a free tool: header, the tool itself, how-to, FAQ, more tools and a CTA. */
export function ToolShell({ tool, children }: { tool: Tool; children: React.ReactNode }) {
  // The next three tools in order, so every tool page is linked from three others.
  const at = tools.findIndex((t) => t.slug === tool.slug);
  const others = [1, 2, 3].map((n) => tools[(at + n) % tools.length]);
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd
          data={[
            breadcrumbLd([['Free WhatsApp tools', '/tools'], [tool.name, `/tools/${tool.slug}`]]),
            {
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: tool.name,
              description: tool.intro,
              url: absoluteUrl(`/tools/${tool.slug}`),
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
              publisher: { '@id': `${siteConfig.url}/#organization` },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: tool.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
          ]}
        />
        <section className="relative -mt-16 overflow-hidden pt-16">
          <div aria-hidden className="bg-mesh absolute inset-0" />
          <div aria-hidden className="bg-grain absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
          <FlowStack
            className="!absolute right-[6%] top-1/2 hidden -translate-y-[35%] lg:block"
            nodes={[
              { title: 'Free tool', sub: 'No sign-up needed', icon: tool.icon, dark: true },
              { title: 'Add your details', sub: 'One short form', icon: PencilLine },
              { title: 'Get the result', sub: 'Ready to use right away', icon: Check, live: true },
            ]}
          />
          <Container className="relative pb-10 pt-12 sm:pt-16">
            <Reveal>
              <Link href="/tools" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-foreground">
                <ArrowLeft className="h-4 w-4" /> All free tools
              </Link>
            </Reveal>
            <Reveal delay={0.04} className="mt-5 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100">
                <tool.icon className="h-6 w-6" />
              </span>
              <Kicker>Free tool</Kicker>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-display text-[2.3rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-5xl lg:max-w-2xl">{tool.name}</h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-600 lg:max-w-xl">{tool.intro}</p>
            </Reveal>
          </Container>
        </section>

        <section className="pb-16">
          <Container>
            {children}
            <aside
              aria-label="Do more with BigBrosAI"
              className="mt-8 flex flex-col gap-5 rounded-3xl border border-brand-100 bg-brand-50/60 p-6 dark:border-brand-900/50 dark:bg-brand-900/20 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                {getProduct(tool.upsell.product) && <ProductGlyph p={getProduct(tool.upsell.product)!} />}
                <div>
                  <p className="text-lg font-bold tracking-tight">{tool.upsell.title}</p>
                  <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-ink-600">
                    {tool.upsell.body}{' '}
                    <Link href={`/products/${tool.upsell.product}`} className="font-semibold text-foreground underline underline-offset-4">
                      See how
                    </Link>
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
                <ButtonLink href={siteConfig.links.signup} arrow className="rounded-full">
                  Try it free
                </ButtonLink>
                <span className="text-xs text-ink-600">Free plan · ₹50 signup bonus</span>
              </div>
            </aside>
          </Container>
        </section>

        <section className="border-t border-border py-16 sm:py-20">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 [&>*]:min-w-0">
            <div>
              <Kicker>How it works</Kicker>
              <h2 className="mt-4 text-2xl font-bold tracking-tight">How to use the {tool.name}</h2>
              <ol className="mt-6 space-y-3">
                {tool.how.map((s, i) => (
                  <li key={s} className="flex gap-3 rounded-2xl border border-border bg-card p-4 text-[15px]">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <Kicker>FAQ</Kicker>
              <h2 className="mt-4 text-2xl font-bold tracking-tight">Common questions</h2>
              <Accordion type="single" collapsible className="mt-4 divide-y divide-border border-y border-border">
                {tool.faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`q${i}`} className="border-0">
                    <AccordionTrigger className="py-4 text-left text-[16px] font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                    <AccordionContent className="pb-4 text-[15px] leading-relaxed text-ink-600">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Container>
        </section>

        <section className="border-t border-border bg-card/50 py-16">
          <Container>
            <h2 className="text-2xl font-bold tracking-tight">More free WhatsApp tools</h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {others.map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="shine shine-soft shine-hover group flex h-full items-start gap-3 rounded-3xl border border-border bg-card p-5 transition-shadow hover:shadow-lift">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <t.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 font-semibold">
                        {t.name} <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                      <span className="mt-0.5 block text-sm text-ink-600">{t.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl mint-panel p-7 text-foreground sm:flex-row sm:items-center">
              <div>
                <p className="text-xl font-bold">Ready for more than a link?</p>
                <p className="mt-1 text-ink-600">Broadcasts, chatbots, a shared inbox and payments — on the official WhatsApp API. Free to start.</p>
              </div>
              <ButtonLink href={siteConfig.links.signup} size="lg" arrow className="shrink-0 rounded-full">
                Start for free
              </ButtonLink>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
