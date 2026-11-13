import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import TiltCard from '@/components/ui/TiltCard';
import { FEATURED_PROJECTS, MORE_PROJECTS, PROJECT_CATEGORIES } from '@/data/projects';
import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/types';
import FeaturedProject from './FeaturedProject';
import ProjectCard from './ProjectCard';

type Filter = ProjectCategory | 'all';

const FILTERS: { id: Filter; label: string }[] = [{ id: 'all', label: 'All' }, ...PROJECT_CATEGORIES];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = MORE_PROJECTS.filter((project) => filter === 'all' || project.category === filter);

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="Selected work"
        title="Featured projects"
        description="Three I would walk you through in an interview, then everything else."
      />

      <div className="mx-auto max-w-6xl space-y-16 sm:space-y-24 lg:space-y-32">
        {FEATURED_PROJECTS.map((project, i) => (
          <FeaturedProject key={project.title} project={project} index={i} />
        ))}
      </div>

      <div className="mx-auto mt-20 max-w-6xl sm:mt-28 lg:mt-36">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mb-10">
          <div>
            <p className="eyebrow mb-2">Archive</p>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">More projects</h3>
          </div>

          <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-1 rounded-full border border-border bg-surface/90 p-1">
            {FILTERS.map(({ id, label }) => {
              const count = id === 'all' ? MORE_PROJECTS.length : MORE_PROJECTS.filter((p) => p.category === id).length;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFilter(id)}
                  aria-pressed={filter === id}
                  className={cn(
                    'relative flex min-h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors',
                    filter === id ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {filter === id && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                  <span className="relative font-mono text-[11px] opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              >
                <TiltCard className="h-full">
                  <ProjectCard project={project} />
                </TiltCard>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </Section>
  );
}
