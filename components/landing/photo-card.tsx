import Image from 'next/image';
import { ArrowUpRight, Check } from 'lucide-react';
import { Container, SmartLink } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { Kicker } from '@/components/landing/kicker';
import { Chip } from '@/components/landing/people';
import { photos, photoSrc, solutionPhotos, type PhotoKey } from '@/lib/photos';
import { solutions } from '@/lib/solutions';
import { cn } from '@/lib/utils';

/** A rounded photo that fills its box, with an optional product card on the corner. Size it with `className`. */
export function PhotoFrame({ photo, chip = true, size, className }: { photo: PhotoKey; chip?: boolean; size?: 'sm'; className?: string }) {
  const p = photos[photo];
  return (
    <div className={cn('relative', className)}>
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-brand-100">
        <Image src={photoSrc(photo, size)} alt={p.alt} width={p.width} height={p.height} unoptimized className="h-full w-full object-cover" style={{ objectPosition: p.focus }} />
      </div>
      {chip && <Chip icon={<Check strokeWidth={3} />} {...p.chip} className="bottom-5 left-5 sm:-left-5 sm:bottom-8" />}
    </div>
  );
}

/** One photo card per industry, linking to its solution page. Two across the top, three below. */
export function IndustryCards({ heading: Heading = 'h3' }: { heading?: 'h2' | 'h3' }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
      {solutions.map((s, i) => {
        const key = solutionPhotos[s.slug];
        return (
          <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06} className={cn(i < 2 ? 'lg:col-span-3' : 'lg:col-span-2', i === 0 && 'sm:max-lg:col-span-2')}>
            <SmartLink
              href={`/solutions/${s.slug}`}
              className={cn('group relative flex h-80 flex-col justify-end overflow-hidden rounded-[2rem] bg-forest sm:h-[22rem]', i < 2 && 'lg:h-[26rem]')}
            >
              {key && (
                <Image
                  src={photoSrc(key, 'sm')}
                  alt=""
                  width={photos[key].width}
                  height={photos[key].height}
                  unoptimized
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                  style={{ objectPosition: photos[key].focus }}
                />
              )}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-forest via-forest/70 to-transparent" />
              <span className="relative flex items-end justify-between gap-4 p-6 text-white sm:p-7">
                <span>
                  <Heading className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{s.name}</Heading>
                  <span className="mt-1.5 block text-[15px] leading-snug text-white/85">{s.hero.title}</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-forest transition-colors group-hover:bg-lime-300">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </span>
            </SmartLink>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Home page band around the industry cards. */
export function IndustriesSection() {
  return (
    <section aria-labelledby="industries-heading" className="py-24 sm:py-32">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Kicker>Solutions</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="industries-heading" className="mt-5 text-[2.1rem] font-bold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              Set up for your <span className="text-brand-700">kind of business.</span>
            </h2>
          </Reveal>
        </div>
        <div className="mt-12">
          <IndustryCards />
        </div>
      </Container>
    </section>
  );
}
