import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { ProductGlyph } from '@/components/landing/product-card';
import { ProductVisual } from '@/components/landing/product-visual';
import { products, type ProductGroup, type ProductVisual as Visual } from '@/lib/catalog';
import { cn } from '@/lib/utils';

/** One product group: every product as a row, beside a live demo of one of them. */
export function ProductGroupPanel({ name, blurb, visual, dark, flip }: { name: ProductGroup; blurb: string; visual: Visual; dark?: boolean; flip?: boolean }) {
  const line = dark ? 'border-white/15' : 'border-brand-200';
  return (
    <section aria-label={name}>
      <Container>
        <Reveal className={cn('overflow-hidden rounded-[2rem]', dark ? 'bg-forest text-white' : 'mint-panel')}>
          <div className={cn('grid gap-10 px-6 py-10 sm:px-12 sm:py-14 lg:items-center lg:gap-14 lg:px-14', flip ? 'lg:grid-cols-[1.12fr_1fr]' : 'lg:grid-cols-[1fr_1.12fr]')}>
            <div className={cn('min-w-0', flip && 'lg:order-last')}>
              <h2 className={cn('text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-[2.6rem]', dark && 'text-white')}>{blurb}</h2>
              <ul className={cn('mt-7 border-t', line)}>
                {products
                  .filter((p) => p.group === name)
                  .map((p) => (
                    <li key={p.slug} className={cn('border-b', line)}>
                      <Link href={`/products/${p.slug}`} className="group flex items-center gap-4 py-4">
                        <ProductGlyph p={p} />
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h3 className={cn('text-[17px] font-bold tracking-tight transition-colors', dark ? 'text-white group-hover:text-lime-300' : 'group-hover:text-brand-800')}>{p.name}</h3>
                            {p.badge && <span className="rounded-full bg-lime-200 px-2 py-0.5 text-[11px] font-bold text-forest">{p.badge}</span>}
                          </span>
                          <span className={cn('mt-0.5 block text-[14.5px] leading-snug', dark ? 'text-white/80' : 'text-ink-600')}>{p.short}</span>
                        </span>
                        <ArrowUpRight className={cn('h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5', dark ? 'text-lime-300' : 'text-brand-700')} />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="min-w-0">
              <ProductVisual visual={visual} />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
