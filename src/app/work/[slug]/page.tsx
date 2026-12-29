import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Tag } from '@/components/shared/Tag';
import Link from 'next/link';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getProjectBySlug, getProjectSlugs } from '@/lib/content';

// Placeholder project data until MDX content pipeline is built.
// NOTE: 'fast-scnn-road-segmentation' and 'financial-well-being' now have
// dedicated static routes with real content — Next.js resolves those static
// routes before this dynamic one, so both are intentionally left out of
// this map. Only 'form-correction' still needs one.
const projectData: Record<string, {
  title: string;
  question: string;
  status: 'complete' | 'in-progress' | 'archived' | 'idea';
  tags: string[];
  date: string;
}> = {
  'form-correction': {
    title: 'Form Correction',
    question: 'Can computer vision provide useful form feedback without requiring constant expert supervision?',
    status: 'in-progress',
    tags: ['Computer Vision', 'Pose Estimation', 'Python'],
    date: '2025',
  },
};

// Projects added in /admin render here too. Skip slugs that own a hand-built route.
const HAND_BUILT = ['fast-scnn-road-segmentation', 'financial-well-being'];

function getProject(slug: string) {
  if (projectData[slug]) return projectData[slug];
  const p = getProjectBySlug(slug);
  if (!p || HAND_BUILT.includes(slug)) return null;
  return { ...p.frontmatter, body: p.content };
}

export async function generateStaticParams() {
  const added = getProjectSlugs().filter((s) => !HAND_BUILT.includes(s));
  return [...new Set([...Object.keys(projectData), ...added])].map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.question,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <SectionContainer className="py-16 sm:py-24" narrow>
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm" aria-label="Breadcrumb">
        <Link href="/work" className="text-text-tertiary hover:text-text-secondary transition-colors">
          Work
        </Link>
        <span className="text-text-tertiary mx-2">/</span>
        <span className="text-text-secondary">{project.title}</span>
      </nav>

      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <StatusBadge status={project.status} />
          <span className="text-xs font-mono text-text-tertiary">{project.date}</span>
        </div>
        <h1 className="text-display text-3xl sm:text-4xl font-bold mb-6 leading-tight">
          {project.question}
        </h1>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </div>

      <div className="prose">
        {'body' in project ? (
          <MDXRemote source={project.body} />
        ) : (
          <p>
            The full write-up is my M.S. Creative Component.{' '}
            <Link href="/notebook/form-correction-creative-component">Read it in the Notebook →</Link>
          </p>
        )}
      </div>
    </SectionContainer>
  );
}
