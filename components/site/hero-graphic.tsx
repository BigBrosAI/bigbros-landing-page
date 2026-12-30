import {
  BadgeIndianRupee,
  Bot,
  Briefcase,
  Check,
  Clock,
  FileCheck2,
  Home,
  Inbox,
  KeyRound,
  Link2,
  Lock,
  MapPin,
  MessageSquareText,
  Phone,
  QrCode,
  Rocket,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { FlowEdge, FlowNode, flowDots, type FlowNodeData } from '@/components/site/flow-graphic';
import { siteConfig } from '@/lib/site';
import { cn } from '@/lib/utils';

/** Four flow nodes per page: a linked pair on each side of the hero title. */
export const heroScenes = {
  careers: [
    { title: 'Real ownership', sub: 'Your work ships fast', icon: Briefcase, dark: true },
    { title: 'Remote-first', sub: 'Work from anywhere', icon: Home },
    { title: 'Ship every week', sub: 'Small, focused team', icon: Rocket },
    { title: 'Team sync', sub: 'Weekly, all remote', icon: Users },
  ],
  changelog: [
    { title: 'New release', sub: 'Shipped this week', icon: Tag, dark: true, live: true },
    { title: 'AI Flow Builder', sub: 'Describe it, get a flow', icon: Sparkles },
    { title: 'Fixed', sub: 'Faster CSV imports', icon: Check },
    { title: 'Roadmap', sub: 'Built from your feedback', icon: Rocket },
  ],
  channels: [
    { title: 'WhatsApp', sub: 'Business API', brand: 'whatsapp', live: true },
    { title: 'Instagram', sub: 'Coming soon', brand: 'instagram' },
    { title: 'Email', sub: 'From your own domain', brand: 'gmail', live: true },
    { title: 'SMS', sub: 'Coming soon', icon: MessageSquareText },
  ],
  contact: [
    { title: 'Open weekdays', sub: 'Mon–Fri · 9 AM – 6 PM IST', icon: Clock, dark: true, live: true },
    { title: 'Call us', sub: siteConfig.phones[0], icon: Phone },
    { title: 'WhatsApp us', sub: siteConfig.whatsapp.display, brand: 'whatsapp' },
    { title: 'Visit us', sub: 'Mathura · Agra', icon: MapPin },
  ],
  integrations: [
    { title: 'Order synced', sub: 'Shopify → WhatsApp', brand: 'shopify', live: true },
    { title: 'Row added', sub: 'Google Sheets', brand: 'googlesheets' },
    { title: 'Payment received', sub: 'Razorpay', brand: 'razorpay' },
    { title: 'Cart recovered', sub: 'WooCommerce', brand: 'woocommerce' },
  ],
  pricing: [
    { title: 'Meta rates', sub: 'Passed through, no markup', icon: BadgeIndianRupee, dark: true },
    { title: 'Wallet', sub: 'Top up as you go', icon: Wallet },
    { title: '1,000 free replies', sub: 'Per number, every month', brand: 'whatsapp' },
    { title: 'Billed in INR', sub: 'Monthly plans', icon: Check },
  ],
  products: [
    { title: 'Broadcasts', sub: 'Send to segments', brand: 'whatsapp', live: true },
    { title: 'AI chatbot', sub: 'Answers 24×7', icon: Bot, dark: true },
    { title: 'Shared inbox', sub: 'Your whole team', icon: Inbox },
    { title: 'Email API', sub: 'Authenticated sending', brand: 'gmail' },
  ],
  security: [
    { title: 'Official platform', sub: 'WhatsApp Business API', icon: ShieldCheck, dark: true },
    { title: 'Encrypted', sub: 'Connections over TLS', icon: Lock },
    { title: 'Role-based access', sub: 'Owners, admins, agents', icon: Users },
    { title: 'Scoped API keys', sub: 'With IP allowlists', icon: KeyRound },
  ],
  tools: [
    { title: 'Link copied', sub: 'wa.me/91…', icon: Link2, live: true },
    { title: 'QR downloaded', sub: 'PNG · SVG', icon: QrCode, dark: true },
    { title: 'Template ready', sub: 'No rejection risks found', icon: FileCheck2 },
    { title: 'Campaign ROI', sub: 'Estimated before sending', icon: TrendingUp },
  ],
} satisfies Record<string, FlowNodeData[]>;

export type HeroScene = keyof typeof heroScenes;

/** Desktop: a linked pair of nodes on each side. The left pair runs first, then the right. */
export function HeroGraphicSides({ scene }: { scene: HeroScene }) {
  const nodes = heroScenes[scene] as FlowNodeData[];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
      {[0, 1].map((side) => (
        <div key={side} className={cn('absolute top-[max(54%,14rem)] h-[11.75rem] w-60 -translate-y-1/2', side ? 'right-[2.5%]' : 'left-[2.5%]')}>
          <div className="absolute -inset-28" style={flowDots} />
          <svg viewBox="0 0 240 188" className="absolute inset-0 h-full w-full overflow-visible">
            <FlowEdge d={side ? 'M148 62 C148 98 92 90 92 126' : 'M92 62 C92 98 148 90 148 126'} delay={0.5 + side * 3} />
          </svg>
          {[0, 1].map((k) => (
            <div key={k} className={cn('absolute w-[13.25rem]', k ? 'bottom-0' : 'top-0', k === side ? 'left-0' : 'right-0')}>
              <FlowNode n={nodes[side * 2 + k]} delay={side * 3 + k * 1.4} className="h-[3.9rem]" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Below xl: the same nodes as a tidy grid under the subtitle, lighting up in turn. */
export function HeroGraphicRow({ scene }: { scene: HeroScene }) {
  const nodes = heroScenes[scene] as FlowNodeData[];
  return (
    <div aria-hidden className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 xl:hidden">
      {nodes.map((n, i) => (
        <FlowNode key={n.title} n={n} delay={i * 1.4} />
      ))}
    </div>
  );
}
