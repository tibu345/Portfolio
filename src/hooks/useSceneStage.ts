import { useCallback, useEffect, useRef } from 'react';

/** Page sections that drive the background scene, in the same order as `SHAPE_NAMES`. */
export const SCENE_SECTION_IDS = ['top', 'skills', 'projects', 'experience', 'contact'] as const;

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

/**
 * Fractional stage for a scroll position: 0 at the first section's centre, 1 at the second, and so on.
 * Each stage holds for a while around its section and the change happens in the stretch between two.
 */
export function stageAt(centers: number[], y: number): number {
  if (centers.length === 0 || y <= centers[0]) return 0;
  for (let i = 0; i < centers.length - 1; i++) {
    const from = centers[i];
    const to = centers[i + 1];
    if (y < to) return to > from ? i + smoothstep(0.2, 0.8, (y - from) / (to - from)) : i + 1;
  }
  return centers.length - 1;
}

/**
 * Returns a getter for the current scene stage. It reads the scroll position on demand (the scene
 * calls it once per frame), so scrolling never re-renders React.
 */
export function useSceneStage(): () => number {
  const centers = useRef<number[]>([]);

  useEffect(() => {
    const measure = () => {
      // The viewport centre can never go lower than this, so cap the last sections to stay reachable.
      const maxY = document.documentElement.scrollHeight - window.innerHeight / 2;
      centers.current = SCENE_SECTION_IDS.flatMap((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect ? [Math.min(rect.top + window.scrollY + rect.height / 2, maxY)] : [];
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return useCallback(() => stageAt(centers.current, window.scrollY + window.innerHeight / 2), []);
}
