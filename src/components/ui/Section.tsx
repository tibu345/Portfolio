import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends ComponentProps<'section'> {
  id: string;
  /** Background tone, alternated so neighbouring sections stay distinguishable. */
  tone?: 'base' | 'raised';
}

export default function Section({ id, tone = 'base', className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative scroll-mt-20 py-20 sm:py-24 lg:py-32 [@media(max-height:30rem)]:py-14',
        // Both tones are mostly opaque: the scene shows through faintly but never competes with text.
        tone === 'raised' ? 'bg-surface/80' : 'bg-background/75',
        className,
      )}
      {...props}
    >
      <div className="container mx-auto px-4 sm:px-6">{children}</div>
    </section>
  );
}
