import { useState } from 'react';
import { useMediaQuery } from './useMediaQuery';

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

/** Whether to load the WebGL background at all. When false the page keeps its static backdrop. */
export function useSceneEnabled(): boolean {
  const [capable] = useState(deviceCanRunScene);
  const motionAllowed = useMediaQuery('(prefers-reduced-motion: no-preference)');
  const printing = useMediaQuery('print');
  return capable && motionAllowed && !printing;
}
