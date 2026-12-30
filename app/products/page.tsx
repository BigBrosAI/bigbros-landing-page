import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PageHero } from '@/components/site/page-hero';
import { ButtonLink, JsonLd } from '@/components/site/primitives';
import { ProductGroupPanel } from '@/components/landing/product-group';
import { ClosingCta } from '@/components/landing/sections';
import { productGroups, products, type ProductGroup, type ProductVisual } from '@/lib/catalog';
import { siteConfig } from '@/lib/site';
import { hubLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Products — WhatsApp API, Inbox, Chatbots, Ads, Payments & Email',
  description:
    'Every BigBrosAI product in one place: free WhatsApp Business API, broadcasts, shared inbox, AI chatbot builder, automation, WhatsApp Forms, payments, click-to-WhatsApp ads, Email API and analytics.',
  path: '/products',
});

/** The demo shown beside each group. */
const groupVisual: Record<ProductGroup, ProductVisual> = { Engage: 'inbox', Automate: 'journey', Grow: 'ads' };

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Products', description: String(metadata.description), path: '/products', items: products.map((p) => [p.name, `/products/${p.slug}`]) })} />
        <PageHero scene="products"
          kicker="Products"
          title={
            <>
              Everything you need to grow on <span className="text-gradient-brand">WhatsApp</span>.
            </>
          }
          subtitle="Ten products that work as one — from the free official API to AI chatbots, payments, ads and email."
        >
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.links.signup} size="xl" arrow className="rounded-full">
              Start for free
            </ButtonLink>
            <ButtonLink href="/pricing" size="xl" variant="outline" className="rounded-full">
              See pricing
            </ButtonLink>
          </div>
        </PageHero>

        <div className="space-y-5 pt-5 sm:space-y-8 sm:pt-8">
          {productGroups.map((g, i) => (
            <ProductGroupPanel key={g.name} {...g} visual={groupVisual[g.name]} dark={i === 1} flip={i === 1} />
          ))}
        </div>
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
