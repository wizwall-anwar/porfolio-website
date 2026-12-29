import type { Metadata } from 'next';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { NotebookCard } from '@/components/notebook/NotebookCard';
import { getAllNotebookEntries } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Open Notebook',
  description: 'Working positions, open questions, and ideas under revision — thinking that invites participation.',
};

const sections = [
  { type: 'position', title: 'Working Positions' },
  { type: 'question', title: 'Open Questions' },
  { type: 'lesson', title: 'Lessons Under Revision' },
] as const;

export default function OpenNotebookPage() {
  const entries = getAllNotebookEntries();

  return (
    <SectionContainer className="py-16 sm:py-24">
      <p className="text-eyebrow mb-3">Open Notebook</p>
      <h1 className="text-display text-3xl sm:text-4xl font-bold mb-4">
        Thinking out loud
      </h1>
      <p className="text-text-secondary mb-12 max-w-lg">
        Positions I hold, questions I haven&apos;t settled, and ideas I&apos;m
        actively revising. You can respond, challenge, or contribute.
      </p>

      <div className="space-y-8">
        {sections.map(({ type, title }, i) => {
          const items = entries.filter((e) => e.frontmatter.openType === type);
          return (
            <section key={type}>
              <h2 className="font-display font-semibold text-xl mb-6 flex items-center gap-3">
                <span className="font-mono text-accent text-sm">0{i + 1}</span>
                {title}
              </h2>
              {items.length === 0 ? (
                <div className="border border-border border-dashed rounded-lg p-8 text-center">
                  <p className="text-text-tertiary font-mono text-sm">Nothing here yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((e) => (
                    <NotebookCard key={e.frontmatter.slug} frontmatter={e.frontmatter} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </SectionContainer>
  );
}
