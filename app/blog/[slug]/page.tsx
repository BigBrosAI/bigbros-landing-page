import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronDown, Link2 } from 'lucide-react';
import { BrandIcon, type BrandSlug } from '@/components/landing/brand-icon';
import { initials } from '@/lib/blog-authors';
import { ReadingProgress } from '@/components/blog/reading-progress';
import { KeyTakeaways } from '@/components/site/key-takeaways';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Container, JsonLd } from '@/components/site/primitives';
import { PostCard } from '@/components/blog/post-card';
import { CtaCard, PostBody, SideCta } from '@/components/blog/blog-blocks';
import { formatDate, getAllPosts, getPost, resolveHref, toMeta } from '@/lib/blog';
import { absoluteUrl, siteConfig } from '@/lib/site';
import { breadcrumbLd, ogImage, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const base = pageMetadata({ title: p.title, description: p.description, path: `/blog/${p.slug}` });
  // Raster covers make better share cards; SVG covers fall back to the site card.
  const image = /\.(png|jpe?g|webp)$/i.test(p.cover) ? { url: p.cover, alt: p.coverAlt } : ogImage;
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', publishedTime: p.date, modifiedTime: p.updated ?? p.date, authors: [p.author], tags: p.tags, images: [image] },
    twitter: { ...base.twitter, images: [image.url] },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const url = absoluteUrl(`/blog/${p.slug}`);
  // Two posts on the same topic plus the next one overall. Counting on from this post
  // means every article is linked from others, not just the newest few.
  const all = getAllPosts();
  const at = all.findIndex((o) => o.slug === p.slug);
  const after = [...all.slice(at + 1), ...all.slice(0, at)];
  const sameTopic = after.filter((o) => o.category === p.category).slice(0, 2);
  const related = [...sameTopic, ...after.filter((o) => !sameTopic.includes(o))].slice(0, 3).map(toMeta);
  const whatsappHref = resolveHref('whatsapp', p.slug);
  const share: { label: string; slug: BrandSlug; href: string }[] = [
    { label: 'Share on WhatsApp', slug: 'whatsapp', href: `https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}` },
    { label: 'Share on LinkedIn', slug: 'linkedin', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: 'Share on X', slug: 'x', href: `https://x.com/intent/post?text=${encodeURIComponent(p.title)}&url=${encodeURIComponent(url)}` },
  ];

  return (
    <>
      <Navbar />
      <ReadingProgress targetId="post-body" />
      <main className="overflow-x-clip">
        <JsonLd
          data={[breadcrumbLd([['Blog', '/blog'], [p.title, `/blog/${p.slug}`]]), {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            articleSection: p.category,
            inLanguage: 'en-IN',
            wordCount: p.readMins * 220,
            isPartOf: { '@type': 'Blog', name: `${siteConfig.name} Blog`, url: absoluteUrl('/blog') },
            headline: p.title,
            description: p.description,
            image: absoluteUrl(p.cover),
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            author: p.byTeam ? { '@id': `${siteConfig.url}/#organization` } : { '@type': 'Person', name: p.author },
            publisher: { '@id': `${siteConfig.url}/#organization` },
            mainEntityOfPage: url,
            keywords: p.tags.join(', '),
          }, ...(p.faqs.length ? [{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }] : [])]}
        />

        {/* header */}
        <section className="relative -mt-16 pt-16">
          <div aria-hidden className="bg-mesh absolute inset-0" />
          <Container className="relative grid grid-cols-1 items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-16 [&>*]:min-w-0">
            <div>
              <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-foreground">
                <ArrowLeft className="h-4 w-4" /> All articles
              </Link>
              <h1 className="mt-6 font-display text-[2.3rem] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[3.1rem]">{p.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-600">{p.description}</p>
              <div className="mt-7 flex items-center gap-3">
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: p.authorColor }}>
                  {initials(p.author)}
                </span>
                <span className="text-sm leading-snug">
                  <span className="block font-semibold">{p.author}</span>
                  <span className="block text-ink-600">
                    <time dateTime={p.updated ?? p.date}>{p.updated ? `Updated ${formatDate(p.updated)}` : formatDate(p.date)}</time> · {p.readMins} min read
                  </span>
                </span>
              </div>
            </div>
            <div className="relative aspect-[2/1] overflow-hidden rounded-[2rem] bg-brand-50">
              <Image src={p.cover} alt={p.coverAlt} fill priority unoptimized sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </Container>
        </section>

        {/* body */}
        <section className="py-14 sm:py-16">
          <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
            <article id="post-body" className="w-full max-w-[46rem]">
              <KeyTakeaways items={p.takeaways} />
              {p.headings.length > 1 && (
                <details className="group mb-10 rounded-2xl border border-border bg-card lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                    In this article <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                  </summary>
                  <ol className="space-y-3 border-t border-border px-5 py-4 text-[15px]">
                    {p.headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="text-ink-600 hover:text-foreground">{h.text}</a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}
              <PostBody blocks={p.blocks} />

              {p.faqs.length > 0 && (
                <section aria-labelledby="faq" className="mt-14">
                  <h2 id="faq" className="scroll-mt-24 font-display text-[1.75rem] font-bold tracking-[-0.025em]">Common questions</h2>
                  <dl className="mt-5 border-t border-border">
                    {p.faqs.map((f) => (
                      <div key={f.q} className="border-b border-border py-5">
                        <dt className="text-[17px] font-bold leading-snug tracking-tight">{f.q}</dt>
                        <dd className="mt-2 text-[16.5px] leading-relaxed text-ink-600">{f.a}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}

              <div className="mt-12 flex flex-wrap items-center gap-3 border-y border-border py-5">
                <span className="text-sm font-semibold">Share this post</span>
                {share.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
                  >
                    <BrandIcon slug={s.slug} className="h-4 w-4" />
                  </a>
                ))}
                <a href={url} className="ml-auto inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-foreground">
                  <Link2 className="h-4 w-4" /> Permalink
                </a>
              </div>

              <div className="mt-10">
                <CtaCard cta={p.cta} variant="end" />
              </div>
            </article>

            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                {p.headings.length > 1 && (
                  <nav aria-label="On this page">
                    <p className="text-[15px] font-bold">In this article</p>
                    <ol className="mt-4 space-y-2.5 border-l border-border pl-4 text-[14px]">
                      {p.headings.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="text-ink-600 transition-colors hover:text-foreground">
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}
                <SideCta cta={p.cta} whatsappHref={whatsappHref} />
              </div>
            </aside>
          </Container>
        </section>

        {related.length > 0 && (
          <section className="border-t border-border py-16 sm:py-20">
            <Container>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Keep reading</h2>
              <ul className="mt-8 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <PostCard post={r} />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
