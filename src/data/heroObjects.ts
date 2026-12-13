import type { WireShape } from '@/lib/three/wireframes';

export interface HeroObject {
  shape: WireShape;
  name: string;
  /** Why this object is here: the experience or work it stands for. */
  caption: string;
  /** Section id the caption links to. */
  target: string;
}

/**
 * The objects the hero cycles through, each standing for a real part of the profile, led by the
 * current focus.
 */
export const HERO_OBJECTS: HeroObject[] = [
  { shape: 'laptop', name: 'AI software', caption: 'LLMs, RAG and agents, LebNet Tech Fellows', target: 'experience' },
  { shape: 'rack', name: 'Backend', caption: 'Services, APIs and databases', target: 'skills' },
  { shape: 'tower', name: 'Networks', caption: 'LTE network quality, internship at touch', target: 'experience' },
  { shape: 'rover', name: 'Robotics', caption: 'Mobile robotics and LIDAR at LAU', target: 'experience' },
];
