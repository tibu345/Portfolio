import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';
import ProjectCover from './ProjectCover';
import ProjectLinks from './ProjectLinks';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  const { title, description, tags, github, demo } = project;
  const primaryHref = demo ?? github;

  return (
    <article
      className={cn(
        'card-interactive group relative flex h-full flex-col overflow-hidden',
        // The stretched title link hides its own outline, so show focus on the whole card.
        'has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-4 has-[.card-link:focus-visible]:outline-primary',
        className,
      )}
    >
      <ProjectCover project={project} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw" className="border-b border-border" />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="mb-3 text-lg font-semibold text-balance transition-colors group-hover:text-primary sm:text-xl">
          {primaryHref ? (
            // Stretched link: the whole card is clickable while nested links stay reachable.
            <a href={primaryHref} target="_blank" rel="noreferrer" className="card-link after:absolute after:inset-0 focus-visible:outline-none">
              {title}
              <ArrowUpRight size={18} aria-hidden className="ml-1 inline-block align-[-2px] transition pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100" />
            </a>
          ) : (
            title
          )}
        </h3>

        <p className="mb-5 text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>

        <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag} className="chip px-2.5 text-[11px]">
              {tag}
            </li>
          ))}
        </ul>

        <ProjectLinks project={project} className="relative z-10 mt-4 border-t border-border pt-2" />
      </div>
    </article>
  );
}
