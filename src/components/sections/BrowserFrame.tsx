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
          <div aria-hidden className="flex size-full items-center justify-center text-muted-foreground">
            <Icon size={36} strokeWidth={1.25} />
          </div>
        )}
      </div>
    </figure>
  );
}
