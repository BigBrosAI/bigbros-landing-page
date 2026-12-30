import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { PageHero } from '@/components/site/page-hero';
import { ButtonLink, JsonLd } from '@/components/site/primitives';
import { IntegrationPanels } from '@/components/landing/integration-panels';
import { ClosingCta } from '@/components/landing/sections';
import { siteConfig } from '@/lib/site';
import { integrationPages } from '@/lib/integration-pages';
import { hubLd, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Integrations — Shopify, WooCommerce, Google Sheets, Meta & more',
  description:
    'Connect BigBrosAI to Shopify, WooCommerce, Google Sheets, Meta ads, WhatsApp Pay and Razorpay — or build your own with the REST API and webhooks.',
  path: '/integrations',
});

export default function IntegrationsPage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-clip">
        <JsonLd data={hubLd({ name: 'Integrations', description: String(metadata.description), path: '/integrations', items: integrationPages.map((i) => [i.name, `/integrations/${i.slug}`]) })} />
        <PageHero scene="integrations"
          kicker="Integrations"
          title={
            <>
              Plugged into the tools <span className="text-gradient-brand">you already use</span>.
            </>
          }
          subtitle="Connect your store, sheets, ads and payments in a few clicks — or build anything with the REST API and webhooks."
        >
          <ButtonLink href={siteConfig.links.docs} size="xl" variant="outline" arrow className="rounded-full">
            Read the API docs
          </ButtonLink>
        </PageHero>

        <section aria-label="All integrations" className="pt-5 sm:pt-8">
          <IntegrationPanels />
        </section>
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
