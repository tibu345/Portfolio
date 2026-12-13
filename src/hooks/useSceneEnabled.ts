import { useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

/** The 3D scene only runs on large screens (Tailwind's `lg`), where the hero has room for its viewport. */
const SCENE_MIN_WIDTH = '(min-width: 64rem)';

type NavigatorHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function deviceCanRunScene(): boolean {
  const { deviceMemory, connection } = navigator as NavigatorHints;
  if (connection?.saveData) return false;
  // Only Chromium reports memory; when it is unknown, assume the device is fine.
  if (deviceMemory !== undefined && deviceMemory < 4) return false;
  try {
    return document.createElement('canvas').getContext('webgl2') !== null;
  } catch {
    return false;
  }
}

/** Whether to load the hero wireframe at all. When false the hero is text only. */
export function useSceneEnabled(): boolean {
  const [capable] = useState(deviceCanRunScene);
  const motionAllowed = useMediaQuery('(prefers-reduced-motion: no-preference)');
  const printing = useMediaQuery('print');
  // Phones and tablets get the page without the scene: it is never downloaded there.
  const largeEnough = useMediaQuery(SCENE_MIN_WIDTH);
  return capable && motionAllowed && largeEnough && !printing;
}
