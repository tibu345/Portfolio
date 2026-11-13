import { Box } from 'lucide-react';
import Picture from '@/components/ui/Picture';
import type { Project } from '@/types';
import { cn } from '@/lib/utils';

interface ProjectCoverProps {
  project: Project;
  sizes: string;
  className?: string;
  /** Load immediately instead of lazily (for covers near the top of the section). */
  eager?: boolean;
}

/** A project's screenshot, or a generated cover for projects that do not have one. */
export default function ProjectCover({ project, sizes, className, eager }: ProjectCoverProps) {
  const { image, icon: Icon = Box } = project;

  return (
    <div className={cn('relative aspect-video overflow-hidden bg-gradient-to-br from-primary/20 via-surface-2 to-surface', className)}>
      {image ? (
        <Picture
          picture={image}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div aria-hidden className="flex size-full items-center justify-center">
          <div className="bg-grid absolute inset-0 opacity-70" />
          <span className="relative rounded-3xl border border-primary/25 bg-primary/10 p-5 text-primary shadow-glow transition-transform duration-700 group-hover:scale-110">
            <Icon size={36} strokeWidth={1.5} />
          </span>
        </div>
      )}
    </div>
  );
}
