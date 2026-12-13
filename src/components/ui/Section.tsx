import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends ComponentProps<'section'> {
  id: string;
  /** "band" sits on a slightly deeper tone, so neighbouring sections read as separate. */
  tone?: 'plain' | 'band';
}

/**
 * A page section with generous vertical rhythm. Sections alternate between plain and a slightly
 * deeper band, and a faint rule fading out at both ends marks where each starts.
 */
export default function Section({ id, tone = 'plain', className, children, ...props }: SectionProps) {
  return (
    <section id={id} className={cn('relative scroll-mt-16 py-16 sm:py-24 lg:py-28 [@media(max-height:30rem)]:py-14', tone === 'band' && 'bg-foreground/[0.035]', className)} {...props}>
      <div
        aria-hidden
        className="absolute inset-x-5 top-0 mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-foreground/15 to-transparent sm:inset-x-6"
      />
      <div className="container mx-auto max-w-6xl px-5 sm:px-6">{children}</div>
    </section>
  );
}
