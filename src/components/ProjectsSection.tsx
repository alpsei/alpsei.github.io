import { projects } from '../data/projects';
import { uiCopy } from '../data/siteContent';
import type { Language } from '../types';
import { ProjectCard } from './ProjectCard';

interface ProjectsSectionProps {
  lang: Language;
}

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const { sections } = uiCopy[lang];
  const hasOddLastCard = projects.length % 2 === 1;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="max-w-2xl">
        <h2
          id="projects-heading"
          className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          {sections.projectsTitle}
        </h2>
        <p className="mt-2 text-sm leading-6 text-ink-muted sm:text-base">
          {sections.projectsSubtitle}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project, index) => {
          const isOddTrailing = hasOddLastCard && index === projects.length - 1;
          return (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              wide={isOddTrailing}
            />
          );
        })}
      </div>
    </section>
  );
}
