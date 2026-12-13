import { ChevronRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { PROJECT_CATEGORIES } from '@/data/projects';
import type { Project } from '@/types';
import BrowserFrame from './BrowserFrame';
import ProjectLinks from './ProjectLinks';

interface FeaturedProjectProps {
  project: Project;
  index: number;
}

/** A case study: framed screenshot and pipeline on the left, the story and a spec table on the right. */
export default function FeaturedProject({ project, index }: FeaturedProjectProps) {
  const { title, tagline, description, category, tags, highlights, impact, pipeline } = project;
  const categoryLabel = PROJECT_CATEGORIES.find((c) => c.id === category)?.label;

  return (
    <Reveal>
      {/* grid-cols-1 caps the column at the screen width, so the swipeable pipeline row cannot widen it. */}
      <article className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-12">
        <div>
          <BrowserFrame project={project} eager={index === 0} />

          {pipeline && (
            <ol
              aria-label={`How ${title} works`}
              className="no-scrollbar -mx-5 mt-4 flex items-center gap-1.5 overflow-x-auto px-5 font-mono text-[11px] sm:-mx-6 sm:px-6 md:mx-0 md:flex-wrap md:gap-y-2 md:overflow-visible md:px-0"
            >
              {pipeline.map((stage, i) => (
                <li key={stage} className="flex shrink-0 items-center gap-1.5">
                  <span className="whitespace-nowrap text-muted-foreground">{stage}</span>
                  {/* Arrows trail their stage, so a wrapped line never starts with one. */}
                  {i < pipeline.length - 1 && <ChevronRight size={13} aria-hidden className="text-muted-foreground" />}
                </li>
              ))}
            </ol>
          )}
        </div>

        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-primary">{String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden>/</span>
            {categoryLabel}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h3>
          {tagline && <p className="mt-2 text-pretty text-lg text-muted-foreground">{tagline}</p>}
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">{description}</p>

          {highlights && (
            <ul className="mt-5 space-y-2">
              {highlights.map((line) => (
                <li key={line} className="flex gap-3 text-sm leading-relaxed">
                  <span aria-hidden className="mt-[0.55rem] h-px w-3 shrink-0 bg-primary" />
                  {line}
                </li>
              ))}
            </ul>
          )}

          <dl className="mt-6 space-y-2 text-sm">
            <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4">
              <dt className="eyebrow pt-0.5 text-[11px]">Stack</dt>
              <dd className="text-foreground">{tags.join(' · ')}</dd>
            </div>
            {impact && (
              <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4">
                <dt className="eyebrow pt-0.5 text-[11px]">Outcome</dt>
                <dd className="text-pretty leading-relaxed text-muted-foreground">{impact}</dd>
              </div>
            )}
          </dl>

          <ProjectLinks project={project} className="mt-2" />
        </div>
      </article>
    </Reveal>
  );
}
