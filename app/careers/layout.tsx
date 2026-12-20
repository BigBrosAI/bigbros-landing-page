import { openJobs } from '@/lib/jobs';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Careers at BigBrosAI',
  description: openJobs.length
    ? 'Join BigBrosAI, a remote-first team helping Indian businesses grow on WhatsApp. See our open roles and apply today.'
    : 'BigBrosAI is a remote-first team helping Indian businesses grow on WhatsApp. We have no open roles right now — see how we work and check back later.',
  path: '/careers',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
