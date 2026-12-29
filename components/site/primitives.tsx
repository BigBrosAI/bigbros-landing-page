import Link from 'next/link';
import type { VariantProps } from 'class-variance-authority';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { isExternal } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-site px-5 sm:px-8', className)}>{children}</div>;
}

/** Internal routes use next/link; dashboard and other absolute URLs are plain anchors. */
export function SmartLink({
  href,
  className,
  children,
  ...rest
}: { href: string; className?: string; children: React.ReactNode } & Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  'href'
>) {
  if (isExternal(href)) {
    return (
      <a href={href} className={className} rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

export function ButtonLink({
  href,
  variant,
  size,
  className,
  arrow,
  children,
  ...rest
}: {
  href: string;
  className?: string;
  arrow?: boolean;
  children: React.ReactNode;
} & VariantProps<typeof buttonVariants> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  return (
    <SmartLink href={href} className={cn(buttonVariants({ variant, size }), 'group', className)} {...rest}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </SmartLink>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
