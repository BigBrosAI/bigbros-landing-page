import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ToolShell } from '@/components/tools/tool-shell';
import { LinkGenerator } from '@/components/tools/link-generator';
import { QrGenerator } from '@/components/tools/qr-generator';
import { TextFormatter } from '@/components/tools/text-formatter';
import { PricingCalculator } from '@/components/tools/pricing-calculator';
import { ChatButtonGenerator } from '@/components/tools/chat-button-generator';
import { TemplateBuilder } from '@/components/tools/template-builder';
import { BulkLinkGenerator } from '@/components/tools/bulk-link-generator';
import { NumberCleaner } from '@/components/tools/number-cleaner';
import { RoiCalculator } from '@/components/tools/roi-calculator';
import { MessageTemplates } from '@/components/tools/message-templates';
import { UpiQrGenerator } from '@/components/tools/upi-qr-generator';
import { QrPosterMaker } from '@/components/tools/qr-poster-maker';
import { CharacterCounter } from '@/components/tools/character-counter';
import { UtmLinkBuilder } from '@/components/tools/utm-link-builder';
import { OptInGenerator } from '@/components/tools/opt-in-generator';
import { CodRtoCalculator } from '@/components/tools/cod-rto-calculator';
import { pageMetadata } from '@/lib/seo';
import { toolBySlug, tools } from '@/lib/tools';

const components: Record<string, React.ComponentType> = {
  'whatsapp-link-generator': LinkGenerator,
  'whatsapp-qr-code-generator': QrGenerator,
  'whatsapp-text-formatter': TextFormatter,
  'whatsapp-pricing-calculator': PricingCalculator,
  'whatsapp-chat-button': ChatButtonGenerator,
  'whatsapp-template-builder': TemplateBuilder,
  'bulk-whatsapp-link-generator': BulkLinkGenerator,
  'whatsapp-number-formatter': NumberCleaner,
  'whatsapp-broadcast-roi-calculator': RoiCalculator,
  'whatsapp-business-message-templates': MessageTemplates,
  'upi-qr-code-generator': UpiQrGenerator,
  'whatsapp-qr-poster-maker': QrPosterMaker,
  'whatsapp-character-counter': CharacterCounter,
  'utm-link-builder': UtmLinkBuilder,
  'whatsapp-opt-in-generator': OptInGenerator,
  'cod-rto-calculator': CodRtoCalculator,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = toolBySlug[slug];
  if (!t) return {};
  return pageMetadata({ title: t.seo.title, description: t.seo.description, path: `/tools/${t.slug}` });
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = toolBySlug[slug];
  const Tool = components[slug];
  if (!tool || !Tool) notFound();
  return (
    <ToolShell tool={tool}>
      <Tool />
    </ToolShell>
  );
}
