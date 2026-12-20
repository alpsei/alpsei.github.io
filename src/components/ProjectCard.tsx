import type { Language, Project, ProjectLinkKind } from '../types';
import { ExternalLinkIcon, GitHubIcon, HuggingFaceIcon } from './Icons';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  /** Applied automatically when an odd final card spans full width on md+ screens. */
  wide?: boolean;
}

function LinkIcon({ kind }: { kind: ProjectLinkKind }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  switch (kind) {
    case 'github':
      return <GitHubIcon className={cls} />;
    case 'huggingface':
      return <HuggingFaceIcon className={cls} />;
    default:
      return <ExternalLinkIcon className={cls} />;
  }
}

export function ProjectCard({ project, lang, wide = false }: ProjectCardProps) {
  return (
    <article
      className={`group flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent/45 ${
        wide ? 'md:col-span-2 md:flex-row md:items-center md:gap-8' : ''
      }`}
    >
      <div className={wide ? 'md:max-w-2xl' : ''}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight text-ink">
            {project.title[lang]}
          </h3>
          {project.status && (
            <span className="inline-flex items-center rounded-md border border-accent/25 bg-accent-tint px-2 py-0.5 text-xs font-medium text-accent">
              {project.status[lang]}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-sm leading-6 text-ink-muted">
          {project.description[lang]}
        </p>

        <ul
          aria-label="Technologies"
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-surface-subtle px-2.5 py-1 font-mono text-xs text-ink-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {project.links.length > 0 && (
        <div
          className={`mt-6 flex flex-wrap items-center gap-2 border-t border-border/70 pt-4 ${
            wide ? 'md:mt-0 md:shrink-0 md:border-t-0 md:pt-0' : ''
          }`}
        >
          {project.links.map((link) => {
            const isLive = link.kind === 'live';
            return (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isLive
                    ? 'bg-accent text-white hover:bg-accent-hover dark:text-slate-950'
                    : 'border border-border bg-canvas text-ink hover:border-accent/50 hover:text-accent'
                }`}
              >
                <LinkIcon kind={link.kind} />
                <span>{link.label[lang]}</span>
              </a>
            );
          })}
        </div>
      )}
    </article>
  );
}
