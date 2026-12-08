import type { Metadata } from 'next';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { getPageDoc } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description: 'Who I am, how I approach unfamiliar problems, and why I care about reducing friction through technology.',
};

export default async function AboutPage() {
  const { frontmatter, content } = getPageDoc('about.md');
  const heading = (frontmatter.title as string) ?? 'How I ended up here';

  return (
    <SectionContainer className="py-16 sm:py-24" narrow>
      <p className="text-eyebrow mb-3">About</p>
      <h1 className="text-display text-3xl sm:text-4xl font-bold mb-8">{heading}</h1>

      <div className="prose">
        <MDXRemote source={content} />

        <div className="flex gap-4 mt-6 not-prose">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5
                       bg-accent text-white font-medium text-sm rounded-md
                       hover:bg-accent-hover transition-colors"
          >
            Get in touch
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5
                       border border-border text-text-primary font-medium text-sm rounded-md
                       hover:bg-surface-raised transition-colors"
          >
            See my work
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
