import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import Section from '@/components/ui/Section';
import SectionHeader from '@/components/ui/SectionHeader';
import { EXPERIENCE } from '@/data/experience';
import { fadeUp, inViewOnce } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Experience as ExperienceEntry } from '@/types';

/** Points shown before the rest is tucked behind "Show more", so the list stays scannable. */
const VISIBLE_POINTS = 3;

function Entry({ item }: { item: ExperienceEntry }) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const hidden = item.description.length - VISIBLE_POINTS;

  return (
    <motion.li
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={inViewOnce}
      className="grid gap-3 py-7 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10"
    >
      <div>
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground tabular-nums">{item.period}</p>
        <p className="mt-2 hidden font-mono text-[11px] uppercase tracking-wider text-primary md:block">{item.type}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {item.organization}
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary md:hidden"> · {item.type}</span>
        </p>

        {/* Printing shows everything regardless of the toggle. */}
        <ul id={listId} className="mt-4 space-y-2">
          {item.description.map((line, i) => (
            <li key={line} className={cn('gap-3 text-sm leading-relaxed text-muted-foreground print:flex', expanded || i < VISIBLE_POINTS ? 'flex' : 'hidden')}>
              <span aria-hidden className="mt-[0.6rem] h-px w-3 shrink-0 bg-foreground/30" />
              {line}
            </li>
          ))}
        </ul>

        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            aria-controls={listId}
            className="-mb-2 mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-foreground print:hidden"
          >
            {expanded ? 'Show less' : `Show ${hidden} more`}
            <ChevronDown size={15} aria-hidden className={cn('transition-transform', expanded && 'rotate-180')} />
          </button>
        )}
      </div>
    </motion.li>
  );
}

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader eyebrow="Experience" title="Experience & education" description="Most recent first." />

      <ol>
        {EXPERIENCE.map((item) => (
          <Entry key={`${item.title}-${item.period}`} item={item} />
        ))}
      </ol>
    </Section>
  );
}
