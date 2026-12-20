import { ArrowUpRight, X } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE } from '@/data/profile';
import { FEATURED_PROJECTS, MORE_PROJECTS } from '@/data/projects';
import { setSkillFilter, usesSkill, useSkillFilter } from '@/lib/skillFilter';
import type { Project } from '@/types';
import FeaturedProject from './FeaturedProject';

interface IndexRowProps {
  number: string;
  title: string;
  description: string;
  meta: string;
  href?: string;
}

/** One row of the project index. The whole row is the link when there is somewhere to go. */
function IndexRow({ number, title, description, meta, href }: IndexRowProps) {
  return (
    <li className="group relative">
      <div className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-5 transition-colors md:grid-cols-[3rem_minmax(0,1.3fr)_minmax(0,1fr)_auto] md:items-center md:rounded-md md:px-3 md:group-hover:bg-surface">
        <span className="font-mono text-xs text-muted-foreground">{number}</span>
        <div className="min-w-0">
          <h4 className="font-medium transition-colors group-hover:text-primary">
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
                {title}
              </a>
            ) : (
              title
            )}
          </h4>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground md:line-clamp-1">{description}</p>
          <p className="mt-2 font-mono text-[11px] text-muted-foreground md:hidden">{meta}</p>
        </div>
        <p className="hidden truncate font-mono text-xs text-muted-foreground md:block">{meta}</p>
        {href && <ArrowUpRight size={16} aria-hidden className="text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />}
      </div>
    </li>
  );
}

export default function Projects() {
  const skill = useSkillFilter();
  const matches = (project: Project) => skill === null || usesSkill(project, skill);
  const featured = FEATURED_PROJECTS.filter(matches);
  const more = MORE_PROJECTS.filter(matches);
  const matchCount = featured.length + more.length;

  return (
    <Section id="projects" tone="band">
      <SectionHeader
        eyebrow="Work"
        title="Selected projects"
        description="Research, competitions, and builds I would walk you through in an interview, then the rest."
      />

      {skill && (
        <p role="status" className="-mt-4 mb-10 flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-primary/30 bg-primary/10 py-1.5 pl-4 pr-1.5 text-sm">
          <span>
            Showing {matchCount} {matchCount === 1 ? 'project' : 'projects'} using <span className="font-semibold text-primary">{skill}</span>
          </span>
          <button
            type="button"
            onClick={() => setSkillFilter(null)}
            className="inline-flex min-h-8 items-center gap-1 rounded bg-foreground/10 px-2.5 text-xs font-medium transition-colors hover:bg-foreground/20"
          >
            <X size={13} aria-hidden /> Clear
          </button>
        </p>
      )}

      <div className="space-y-14 lg:space-y-20">
        {featured.map((project, i) => (
          <FeaturedProject key={project.title} project={project} index={i} />
        ))}
      </div>

      <Reveal className="mt-20 lg:mt-28">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight">Project index</h3>
          <span className="eyebrow text-[11px]">{more.length + 1} entries</span>
        </div>

        <ul className="divide-y divide-border">
          {more.map((project, i) => (
            <IndexRow
              key={project.title}
              number={String(i + 1).padStart(2, '0')}
              title={project.title}
              description={project.description}
              meta={project.tags.join(' · ')}
              href={project.demo ?? project.github}
            />
          ))}
          <IndexRow
            number={String(more.length + 1).padStart(2, '0')}
            title="More on GitHub"
            description="Source for these projects, and anything newer."
            meta={PROFILE.github}
            href={`https://${PROFILE.github}`}
          />
        </ul>
      </Reveal>
    </Section>
  );
}
