import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Rss } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Container, JsonLd } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { PostMetaLine } from '@/components/blog/post-card';
import { BlogExplorer } from '@/components/blog/blog-explorer';
import { ClosingCta } from '@/components/landing/sections';
import { getAllPosts, toMeta, type PostMeta } from '@/lib/blog';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';
import { absoluteUrl, siteConfig } from '@/lib/site';
import { toolBySlug, tools } from '@/lib/tools';

/** Posts for someone new to the topic, in reading order. */
const startHere = ['whatsapp-business-api-benefits', 'whatsapp-marketing-strategy-2026', 'send-bulk-whatsapp-messages-officially', 'signs-you-need-a-whatsapp-chatbot'];
const toolPicks = ['whatsapp-link-generator', 'whatsapp-qr-poster-maker', 'whatsapp-template-builder', 'whatsapp-pricing-calculator'];

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Blog: WhatsApp Marketing, Chatbots & Growth Tips',
    description: 'The BigBrosAI blog: product updates, WhatsApp marketing strategies, AI chatbot tips and growth playbooks for Indian businesses.',
    path: '/blog',
  }),
  alternates: { canonical: '/blog', types: { 'application/rss+xml': '/blog/rss.xml' } },
};

export default function BlogIndex() {
  const posts = getAllPosts().map(toMeta);
  const lead = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== lead);
  const starters = startHere.map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is PostMeta => !!p && p !== lead);
  const freeTools = toolPicks.map((slug) => toolBySlug[slug]).filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd
          data={[
            breadcrumbLd([['Blog', '/blog']]),
            {
              '@context': 'https://schema.org',
              '@type': 'Blog',
              name: `${siteConfig.name} Blog`,
              url: absoluteUrl('/blog'),
              publisher: { '@id': `${siteConfig.url}/#organization` },
              blogPost: posts.slice(0, 20).map((p) => ({
                '@type': 'BlogPosting',
                headline: p.title,
                url: absoluteUrl(`/blog/${p.slug}`),
                datePublished: p.date,
                author: p.byTeam ? { '@id': `${siteConfig.url}/#organization` } : { '@type': 'Person', name: p.author },
              })),
            },
          ]}
        />
        <section className="relative -mt-16 pt-16">
          <div aria-hidden className="bg-mesh absolute inset-0" />
          <Container className="relative pb-12 pt-14 sm:pb-14 sm:pt-20">
            <h1 className="max-w-4xl font-display text-[2.7rem] font-bold leading-[1.02] tracking-[-0.045em] sm:text-[4.2rem]">
              Grow your business <span className="text-gradient-brand">on WhatsApp</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <p className="max-w-2xl text-lg leading-relaxed text-ink-600 sm:text-xl">Practical playbooks, chatbot tips and pricing explained, for Indian businesses that sell and support on WhatsApp.</p>
              <a href="/blog/rss.xml" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-600 hover:text-foreground">
                <Rss className="h-4 w-4 text-brand-700" /> RSS feed
              </a>
            </div>
          </Container>
        </section>

        {/* lead story + where to start */}
        {lead && (
          <section className="pb-20 pt-10 sm:pb-24">
            <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-14 [&>*]:min-w-0">
              <Reveal>
                <Link href={`/blog/${lead.slug}`} className="group block">
                  <span className="relative block aspect-[2/1] overflow-hidden rounded-[2rem] bg-brand-50">
                    <Image
                      src={lead.cover}
                      alt={lead.coverAlt}
                      fill
                      priority
                      unoptimized
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-7 block">
                    <PostMetaLine post={lead} />
                  </span>
                  <h2 className="mt-3 max-w-2xl font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.035em] transition-colors group-hover:text-brand-800 sm:text-[2.8rem]">{lead.title}</h2>
                  <span className="mt-4 block max-w-2xl text-[17px] leading-relaxed text-ink-600">{lead.description}</span>
                </Link>
              </Reveal>

              <Reveal delay={0.08} className="mint-panel self-start rounded-[2rem] p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold tracking-tight">New to WhatsApp for business? Start here</h2>
                <ol className="mt-5 border-t border-brand-200">
                  {starters.map((p, i) => (
                    <li key={p.slug} className="border-b border-brand-200">
                      <Link href={`/blog/${p.slug}`} className="group flex gap-4 py-5">
                        <span aria-hidden className="font-display text-2xl font-bold leading-none text-brand-700">{i + 1}</span>
                        <span>
                          <span className="block text-[17px] font-bold leading-snug tracking-tight transition-colors group-hover:text-brand-800">{p.title}</span>
                          <span className="mt-1.5 block text-[13.5px] text-ink-600">{p.readMins} min read</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </Container>
          </section>
        )}

        <section className="border-t border-border py-16 sm:py-20">
          <Container>
            <h2 className="mb-8 font-display text-3xl font-bold tracking-[-0.03em] sm:text-[2.6rem]">All articles</h2>
            <BlogExplorer posts={rest} />
          </Container>
        </section>

        {/* put the reading to use */}
        <section className="pb-4">
          <Container>
            <Reveal className="grid gap-10 rounded-[2rem] bg-forest px-7 py-10 text-white sm:px-12 sm:py-14 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
              <div>
                <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.6rem]">Put it to work with free tools</h2>
                <p className="mt-4 max-w-sm text-lg leading-relaxed text-white/85">No signup and nothing to install.</p>
                <Link href="/tools" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-lime-300 px-6 text-[15px] font-semibold text-forest transition-colors hover:bg-lime-200">
                  See all {tools.length} tools <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <ul className="border-t border-white/15">
                {freeTools.map((t) => (
                  <li key={t.slug} className="border-b border-white/15">
                    <Link href={`/tools/${t.slug}`} className="group flex items-center gap-4 py-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lime-300 text-forest">
                        <t.icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-bold tracking-tight transition-colors group-hover:text-lime-300">{t.name}</span>
                        <span className="mt-0.5 block text-[14.5px] leading-snug text-white/80">{t.short}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-lime-300" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
        <ClosingCta look="street" />
      </main>
      <Footer />
    </>
  );
}
