import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}

/** Left-aligned section heading: a small label, then the title and an optional intro. */
export default function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <Reveal className="mb-10 max-w-3xl sm:mb-14">
      <p className="eyebrow text-primary">{eyebrow}</p>
      <h2 className="mt-4 text-display-md text-balance">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
    </Reveal>
  );
}
