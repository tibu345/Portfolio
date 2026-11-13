import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

const linkClass = 'inline-flex min-h-11 items-center gap-1.5 text-foreground/80 transition-colors hover:text-primary';

/** "Live demo" / "Source" links for a project. Renders nothing when the project has neither. */
export default function ProjectLinks({ project, className }: { project: Project; className?: string }) {
  const { title, demo, github } = project;
  if (!demo && !github) return null;

  return (
    <div className={cn('flex gap-5 text-sm', className)}>
      {demo && (
        <a href={demo} target="_blank" rel="noreferrer" className={linkClass} aria-label={`Live demo of ${title}`}>
          <ExternalLink size={14} aria-hidden /> Live demo
        </a>
      )}
      {github && (
        <a href={github} target="_blank" rel="noreferrer" className={linkClass} aria-label={`Source code of ${title}`}>
          <Github size={14} aria-hidden /> Source
        </a>
      )}
    </div>
  );
}
