import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HERO_OBJECTS } from '@/data/heroObjects';
import { heroSignal } from '@/lib/sceneSignal';
import { cn } from '@/lib/utils';

/** How long each object stays before the hero moves to the next one. */
const CYCLE_MS = 9000;
/** After the visitor picks an object by hand, leave it alone for this long. */
const HOLD_MS = 25000;

/**
 * The caption beneath the hero model. It drives which model the wireframe draws,
 * names it, says what part of the profile it stands for, and links there.
 */
export default function HeroCaption({ id }: { id?: string }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const holdUntil = useRef(0);
  const object = HERO_OBJECTS[index];

  // Tell the wireframe which model to show.
  useEffect(() => {
    heroSignal.shape = HERO_OBJECTS[index].shape;
  }, [index]);

  // Move on to the next object every few seconds while the hero is on screen.
  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      const heroVisible = window.scrollY < window.innerHeight * 0.6;
      if (document.hidden || !heroVisible || performance.now() < holdUntil.current) return;
      setIndex((i) => (i + 1) % HERO_OBJECTS.length);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  const show = (next: number) => {
    holdUntil.current = performance.now() + HOLD_MS;
    setIndex(next);
  };

  return (
    <div id={id} className="flex max-w-full items-center gap-3">
      <div role="group" aria-label="Choose the object shown" className="flex shrink-0 items-center">
        {HERO_OBJECTS.map((entry, i) => (
          <button
            key={entry.shape}
            type="button"
            onClick={() => show(i)}
            aria-label={`Show ${entry.name.toLowerCase()}`}
            aria-pressed={i === index}
            className="group/dot flex h-9 w-4 items-center justify-center"
          >
            <span className={cn('block h-1.5 rounded-full transition-all', i === index ? 'w-4 bg-primary' : 'w-1.5 bg-foreground/20 group-hover/dot:bg-foreground/40')} />
          </button>
        ))}
      </div>

      <a href={`#${object.target}`} className="group/caption flex min-w-0 items-center gap-2 py-1.5 text-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={object.shape}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="min-w-0 truncate"
          >
            <span className="font-medium text-foreground">{object.name}</span>
            <span className="text-muted-foreground"> · {object.caption}</span>
          </motion.span>
        </AnimatePresence>
        <ArrowUpRight size={14} aria-hidden className="shrink-0 text-muted-foreground transition-colors group-hover/caption:text-primary" />
      </a>
    </div>
  );
}
