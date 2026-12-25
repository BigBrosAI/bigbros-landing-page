import type { LucideIcon } from 'lucide-react';
import { BrandTile, type BrandSlug } from '@/components/landing/brand-icon';
import { cn } from '@/lib/utils';

/*
 * Page-hero graphics drawn like the dashboard's flow canvas: white nodes on a dotted
 * page, joined by an edge that a pulse runs along. CSS only, so heroes stay server-rendered.
 * All timing is in globals.css (.flow-node, .flow-pulse); one lap lasts 6s.
 */

export type FlowNodeData = {
  title: string;
  sub: string;
  icon?: LucideIcon;
  brand?: BrandSlug;
  /** lime tile, for the node that matters most */
  dark?: boolean;
  live?: boolean;
};

export function FlowNode({ n, delay = 0, className }: { n: FlowNodeData; delay?: number; className?: string }) {
  const Icon = n.icon;
  return (
    <div className={cn('flow-node flex items-center gap-3 rounded-[14px] border border-dash-200 bg-white p-3 pr-3.5 text-left text-dash-900', className)} style={{ animationDelay: `${delay}s` }}>
      {n.brand ? (
        <BrandTile slug={n.brand} size={36} />
      ) : (
        <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', n.dark ? 'bg-lime-300 text-forest' : 'border border-brand-100 bg-brand-50 text-brand-700')}>
          {Icon && <Icon className="h-[18px] w-[18px]" />}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2 text-[13px] font-semibold leading-tight">
          {n.title}
          {n.live && <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#16a34a] motion-reduce:animate-none" />}
        </span>
        <span className="mt-0.5 line-clamp-2 block text-[12px] leading-tight text-dash-500">{n.sub}</span>
      </span>
    </div>
  );
}

export const flowDots: React.CSSProperties = {
  backgroundImage: 'radial-gradient(#b9c8bf 1.1px, transparent 1.1px)',
  backgroundSize: '20px 20px',
  maskImage: 'radial-gradient(closest-side, #000 45%, transparent)',
  WebkitMaskImage: 'radial-gradient(closest-side, #000 45%, transparent)',
};

/** Edge between two nodes; the pulse leaves `delay` seconds into the lap. */
export function FlowEdge({ d, delay }: { d: string; delay: number }) {
  return (
    <>
      <path d={d} fill="none" stroke="#c5d0c9" strokeWidth="2" />
      <path d={d} pathLength={100} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" className="flow-pulse" style={{ animationDelay: `${delay}s` }} />
    </>
  );
}

/** Nodes in a zigzag, for heroes with room beside the title. */
export function FlowStack({ nodes, className }: { nodes: FlowNodeData[]; className?: string }) {
  const ROW = 104;
  const H = 64;
  return (
    <div aria-hidden className={cn('pointer-events-none relative w-72', className)} style={{ height: ROW * (nodes.length - 1) + H }}>
      <div className="absolute -inset-20" style={flowDots} />
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        {nodes.slice(1).map((n, i) => {
          const [a, b] = i % 2 ? [180, 108] : [108, 180];
          const y = i * ROW + H;
          return <FlowEdge key={n.title} d={`M${a} ${y} C${a} ${y + 24} ${b} ${y + 16} ${b} ${y + ROW - H}`} delay={0.5 + i * 1.4} />;
        })}
      </svg>
      {nodes.map((n, i) => (
        <div key={n.title} className={cn('absolute w-[13.5rem]', i % 2 ? 'right-0' : 'left-0')} style={{ top: i * ROW }}>
          <FlowNode n={n} delay={i * 1.4} className="h-16" />
        </div>
      ))}
    </div>
  );
}
