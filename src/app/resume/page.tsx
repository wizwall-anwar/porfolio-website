import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionContainer } from '@/components/layout/SectionContainer';
import { Tag } from '@/components/shared/Tag';
import { getPageJson } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Anwar Ayoon — data analyst and applied machine learning practitioner. Resume and professional background.',
};

interface ResumeData {
  summary: string;
  contact: { email: string; linkedin: string; github: string };
  skillGroups: { label: string; skills: string[] }[];
  experience: { role: string; org: string; location: string; dates: string; bullets: string[] }[];
  projects: { title: string; meta: string; href?: string | null; flagged?: boolean; bullets: string[] }[];
  education: { degree: string; dates: string; detail: string }[];
  certifications: string[];
  honors: string[];
}

export default function ResumePage() {
  const resume = getPageJson<ResumeData>('resume.json');
  const { summary, contact, skillGroups, experience, projects, education, certifications, honors } = resume;

  return (
    <SectionContainer className="py-16 sm:py-24" narrow>
      <p className="text-eyebrow mb-3">Resume</p>
      <h1 className="text-display text-3xl sm:text-4xl font-bold mb-4">
        Anwar Ayoon
      </h1>
      <p className="text-text-secondary mb-6 max-w-lg">{summary}</p>

      <div className="flex flex-wrap gap-4 mb-6 text-sm">
        <a href={`mailto:${contact.email}`} className="text-accent-text hover:text-accent-hover transition-colors">
          {contact.email}
        </a>
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-accent-text hover:text-accent-hover transition-colors">
          LinkedIn ↗
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-accent-text hover:text-accent-hover transition-colors">
          GitHub ↗
        </a>
      </div>

      <div className="flex gap-4 mb-12">
        <a
          href="/files/resume.pdf"
          download
          className="inline-flex items-center gap-2 px-5 py-2.5
                     bg-accent text-white font-medium text-sm rounded-md
                     hover:bg-accent-hover transition-colors"
        >
          Download PDF
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
          </svg>
        </a>
      </div>

      {/* Skills */}
      <section className="mb-14">
        <h2 className="font-display font-semibold text-xl mb-5">Skills</h2>
        <div className="space-y-4">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="text-xs font-mono text-text-tertiary uppercase tracking-wider mb-2">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-14">
        <h2 className="font-display font-semibold text-xl mb-5">Experience</h2>
        <div className="space-y-8">
          {experience.map((job) => (
            <div key={job.role} className="border-l-2 border-border pl-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <p className="font-medium text-text-primary">{job.role}</p>
                <span className="text-xs font-mono text-text-tertiary shrink-0">{job.dates}</span>
              </div>
              <p className="text-sm text-text-secondary mb-3">
                {job.org} · {job.location}
              </p>
              <ul className="space-y-1.5">
                {job.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-text-secondary leading-relaxed flex gap-2">
                    <span className="text-text-tertiary shrink-0" aria-hidden="true">–</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-14">
        <h2 className="font-display font-semibold text-xl mb-5">Projects</h2>
        <div className="space-y-8">
          {projects.map((project) => (
            <div key={project.title} className="border-l-2 border-border pl-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                {project.href ? (
                  <Link href={project.href} className="font-medium text-accent-text hover:text-accent-hover transition-colors">
                    {project.title} →
                  </Link>
                ) : (
                  <p className="font-medium text-text-primary">{project.title}</p>
                )}
                <span className="text-xs font-mono text-text-tertiary shrink-0">{project.meta}</span>
              </div>
              {project.flagged && (
                <p className="text-xs text-status-wip font-mono mb-2">
                  ⚠ some claims here don&apos;t yet match the detailed case study — see note below
                </p>
              )}
              <ul className="space-y-1.5">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-text-secondary leading-relaxed flex gap-2">
                    <span className="text-text-tertiary shrink-0" aria-hidden="true">–</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {projects.some((p) => p.flagged) && (
          <div className="mt-6 p-4 rounded-lg border border-status-wip/30 bg-status-wip-bg/20 text-sm text-text-secondary leading-relaxed">
            <strong className="text-status-wip">Note on the flagged entry above:</strong> the
            Fast-SCNN bullets here (quantization, structured pruning, 3× latency reduction,
            Jetson Nano deployment) don&apos;t match the detailed account behind the{' '}
            <Link href="/work/fast-scnn-road-segmentation" className="text-accent-text hover:text-accent-hover underline">
              full case study
            </Link>
            , which states those steps were identified as future work, not completed. This is
            flagged here rather than silently resolved one way or the other — it needs to be
            reconciled before this resume and that case study should sit on the same site.
          </div>
        )}
      </section>

      {/* Education */}
      <section className="mb-14">
        <h2 className="font-display font-semibold text-xl mb-5">Education</h2>
        <div className="space-y-5">
          {education.map((ed) => (
            <div key={ed.degree} className="border-l-2 border-border pl-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                <p className="font-medium text-text-primary">{ed.degree}</p>
                <span className="text-xs font-mono text-text-tertiary shrink-0">{ed.dates}</span>
              </div>
              <p className="text-sm text-text-secondary">{ed.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mb-14">
        <h2 className="font-display font-semibold text-xl mb-5">Certifications</h2>
        <ul className="space-y-1.5">
          {certifications.map((c) => (
            <li key={c} className="text-sm text-text-secondary">{c}</li>
          ))}
        </ul>
      </section>

      {/* Honors */}
      <section>
        <h2 className="font-display font-semibold text-xl mb-5">Honors & Publications</h2>
        <ul className="space-y-1.5">
          {honors.map((h) => (
            <li key={h} className="text-sm text-text-secondary">{h}</li>
          ))}
        </ul>
      </section>
    </SectionContainer>
  );
}
