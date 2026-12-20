import { Box } from 'lucide-react';
import Picture from '@/components/ui/Picture';
import type { Project } from '@/types';

/**
 * A project screenshot in a softly rounded frame, at a fixed 16:10 ratio so every project
 * reads the same. Slightly muted until hovered, so images never outshout the text beside them.
 */
export default function BrowserFrame({ project, eager }: { project: Project; eager?: boolean }) {
  const { image, icon: Icon = Box } = project;

  return (
    <figure className="group overflow-hidden rounded-xl border border-border/60 bg-surface shadow-lg shadow-black/20">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {image ? (
          <Picture
            picture={image}
            sizes="(min-width: 768px) 36rem, 100vw"
            loading={eager ? 'eager' : 'lazy'}
            className="size-full object-cover object-top opacity-90 saturate-[0.8] transition duration-500 group-hover:opacity-100 group-hover:saturate-100"
          />
        ) : (
          // No screenshot (research, competitions): a typographic cover on engineering paper instead.
          <div aria-hidden className="relative flex size-full flex-col justify-between p-6 sm:p-8">
            <div className="bg-grid absolute inset-0 opacity-80" />
            <Icon size={44} strokeWidth={1.25} className="relative text-primary transition-transform duration-500 group-hover:scale-105" />
            <div className="relative">
              <p className="eyebrow text-[10px] sm:text-[11px]">{project.tags.slice(0, 3).join(' · ')}</p>
              <p className="mt-2 max-w-[22ch] text-xl font-semibold leading-tight tracking-tight text-balance text-foreground/90 sm:text-2xl">{project.title}</p>
            </div>
          </div>
        )}
      </div>
    </figure>
  );
}
