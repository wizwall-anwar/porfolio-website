import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDir = path.join(process.cwd(), 'content');

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  question: string;
  status: 'complete' | 'in-progress' | 'archived' | 'idea';
  date: string;
  tags: string[];
  result: string;
  lesson: string;
  thumbnail?: string;
  order: number;
}

export interface NotebookFrontmatter {
  title: string;
  slug: string;
  category: string;
  date: string;
  status: 'published' | 'draft';
  relatedProject?: string;
  references?: string[];
  // Set to show the post on /open-notebook under the matching heading.
  openType?: 'position' | 'question' | 'lesson';
}

export interface ContentItem<T> {
  frontmatter: T;
  content: string;
}

function getContentFiles(subdir: string): string[] {
  const dir = path.join(contentDir, subdir);
  if (!fs.existsSync(dir)) return [];
  // Ignore _-prefixed files (e.g. _TEMPLATE.mdx) so examples never render.
  return fs.readdirSync(dir).filter(
    (f) => (f.endsWith('.mdx') || f.endsWith('.md')) && !f.startsWith('_')
  );
}

// Returns null instead of throwing, so one malformed MDX file (bad frontmatter,
// missing slug) is skipped with a warning rather than crashing the whole build.
// This is what makes editing content directly in GitHub's web UI safe.
function readContentFile<T extends { slug?: unknown }>(
  subdir: string,
  filename: string
): ContentItem<T> | null {
  try {
    const raw = fs.readFileSync(path.join(contentDir, subdir, filename), 'utf-8');
    const { data, content } = matter(raw);
    if (typeof data.slug !== 'string' || !data.slug) {
      console.warn(`[content] Skipping ${subdir}/${filename}: missing or invalid "slug" in frontmatter`);
      return null;
    }
    return { frontmatter: data as T, content };
  } catch (err) {
    console.warn(`[content] Skipping ${subdir}/${filename}: ${(err as Error).message}`);
    return null;
  }
}

function readAll<T extends { slug?: unknown }>(subdir: string): ContentItem<T>[] {
  return getContentFiles(subdir)
    .map((f) => readContentFile<T>(subdir, f))
    .filter((item): item is ContentItem<T> => item !== null);
}

// Projects
export function getAllProjects(): ContentItem<ProjectFrontmatter>[] {
  return readAll<ProjectFrontmatter>('projects').sort(
    (a, b) => a.frontmatter.order - b.frontmatter.order
  );
}

export function getProjectBySlug(slug: string): ContentItem<ProjectFrontmatter> | null {
  return readAll<ProjectFrontmatter>('projects').find((i) => i.frontmatter.slug === slug) ?? null;
}

export function getProjectSlugs(): string[] {
  return readAll<ProjectFrontmatter>('projects').map((i) => i.frontmatter.slug);
}

// Notebook
export function getAllNotebookEntries(): ContentItem<NotebookFrontmatter>[] {
  return readAll<NotebookFrontmatter>('notebook')
    .filter((item) => item.frontmatter.status === 'published')
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
    );
}

export function getNotebookBySlug(slug: string): ContentItem<NotebookFrontmatter> | null {
  return readAll<NotebookFrontmatter>('notebook').find((i) => i.frontmatter.slug === slug) ?? null;
}

export function getNotebookSlugs(): string[] {
  return readAll<NotebookFrontmatter>('notebook').map((i) => i.frontmatter.slug);
}

// Single-file "page" content (About, Resume) edited via the CMS as one file each.
export function getPageJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(contentDir, 'pages', file), 'utf-8')) as T;
}

export function getPageDoc(file: string): { frontmatter: Record<string, unknown>; content: string } {
  const { data, content } = matter(fs.readFileSync(path.join(contentDir, 'pages', file), 'utf-8'));
  return { frontmatter: data, content };
}
