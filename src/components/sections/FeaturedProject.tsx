import { Check } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import TiltCard from '@/components/ui/TiltCard';
import { PROJECT_CATEGORIES } from '@/data/projects';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';
import ProjectCover from './ProjectCover';
import ProjectLinks from './ProjectLinks';

interface FeaturedProjectProps {
  project: Project;
  index: number;
}

/** A large case-study row: screenshot on one side, the story on the other, alternating. */
export default function FeaturedProject({ project, index }: FeaturedProjectProps) {
  const { title, tagline, description, category, tags, highlights, impact } = project;
  const categoryLabel = PROJECT_CATEGORIES.find((c) => c.id === category)?.label;
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article className="grid items-center gap-6 md:grid-cols-2 md:gap-10 lg:gap-16">
        <TiltCard className={cn(flipped && 'md:order-2')}>
          <div className="card group overflow-hidden p-2 shadow-2xl shadow-black/40">
            <ProjectCover project={project} sizes="(min-width: 768px) 50vw, 100vw" className="rounded-[1.25rem]" eager={index === 0} />
          </div>
        </TiltCard>

        <div>
          <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-primary">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden className="h-px w-8 bg-primary/40" />
            <span>{categoryLabel}</span>
          </p>
          <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">{title}</h3>
          {tagline && <p className="mt-3 font-serif text-xl italic text-foreground/80 text-balance sm:text-2xl">{tagline}</p>}
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{description}</p>

          {highlights && (
            <ul className="mt-5 space-y-2">
              {highlights.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                  <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-primary" />
                  {line}
                </li>
              ))}
            </ul>
          )}

          {impact && (
            <p className="mt-5 border-l-2 border-primary/50 pl-4 text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Outcome. </span>
              {impact}
            </p>
          )}

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag} className="chip px-2.5 text-[11px]">
                {tag}
              </li>
            ))}
          </ul>

          <ProjectLinks project={project} className="mt-3" />
        </div>
      </article>
    </Reveal>
  );
}
