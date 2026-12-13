import type { WireShape } from '@/lib/three/wireframes';

/**
 * Hand-off between the hero caption (DOM) and the WebGL wireframe, which loads separately.
 * The wireframe reads this once per frame; nothing here triggers a React render.
 */
export const heroSignal = {
  /** The model the hero is showing. Changing it makes the wireframe erase and redraw. */
  shape: 'laptop' as WireShape,
};

/** The hero caption beneath the model. */
export const HERO_TERMINAL_ID = 'hero-caption';
/** The box in the hero that holds the 3D model. */
export const HERO_SPHERE_ANCHOR_ID = 'hero-model';
