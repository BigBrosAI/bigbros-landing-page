import Image from 'next/image';
import { cn } from '@/lib/utils';

/** Product drawings shared with the emails and dashboard. Transparent, made to sit on a mint surface. */
export type SceneName = 'welcome' | 'day2' | 'results' | 'connected';

export function Scene({ name, className }: { name: SceneName; className?: string }) {
  return <Image src={`/scenes/${name}.webp`} alt="" width={1200} height={520} unoptimized className={cn('h-auto w-full', className)} />;
}
