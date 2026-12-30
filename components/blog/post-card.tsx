import Link from 'next/link';
import Image from 'next/image';
import { formatDate, type PostMeta } from '@/lib/blog-shared';

/** Category, date and reading time in one quiet line. */
export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-ink-600">
      <span className="font-semibold text-brand-800">{post.category}</span>
      <span aria-hidden>·</span>
      {formatDate(post.date)}
      <span aria-hidden>·</span>
      {post.readMins} min read
    </span>
  );
}

/** Blog post in a grid: the cover, then the text straight on the page. */
export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <span className="relative block aspect-[2/1] overflow-hidden rounded-[1.5rem] bg-brand-50">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          unoptimized
          sizes="(min-width: 1024px) 400px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="mt-5 block">
        <PostMetaLine post={post} />
      </span>
      <h3 className="mt-2.5 font-display text-[1.35rem] font-bold leading-[1.2] tracking-[-0.02em] transition-colors group-hover:text-brand-800">{post.title}</h3>
      <span className="mt-2 line-clamp-2 block text-[15.5px] leading-relaxed text-ink-600">{post.description}</span>
    </Link>
  );
}
