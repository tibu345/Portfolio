/**
 * Hand-off between the hero (DOM) and the WebGL scene, which load independently.
 * The scene reads these once per frame; nothing here triggers a React render.
 */
export const heroSignal = {
  /** True once the hero terminal has run its last command; the sphere forms only after that. */
  terminalFinished: false,
};

/** The hero terminal: particles stream out of its centre when the sphere is generated. */
export const HERO_TERMINAL_ID = 'hero-terminal';
/** Invisible box in the hero that marks where the sphere sits and how large it may be. */
export const HERO_SPHERE_ANCHOR_ID = 'hero-sphere-anchor';
