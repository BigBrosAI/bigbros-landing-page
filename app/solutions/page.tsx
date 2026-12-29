import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Container } from '@/components/site/primitives';
import { PageHero } from '@/components/site/page-hero';
import { ClosingCta } from '@/components/landing/sections';
import { IndustryCards } from '@/components/landing/photo-card';
import { pageMetadata } from '@/lib/seo';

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
        <PageHero
          kicker="Solutions"
          title="WhatsApp, set up for your kind of business"
          subtitle="Ready-made flows and ideas for the businesses we work with most. Start from one and change anything."
          tight
        />
        <section className="pb-20">
          <Container>
            <IndustryCards />
          </Container>
        </section>
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
