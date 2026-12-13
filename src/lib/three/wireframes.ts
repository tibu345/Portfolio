import { BufferAttribute, BufferGeometry } from 'three';

/**
 * Line-art models for the hero, built from plain line segments like a CAD wireframe.
 * Every segment carries:
 *  - aOrder: its place in the drawing order (0–1), so the model can draw itself in line by line;
 *  - aKind: 0 structure, 1 live detail (code, status lights, signals) that pulses, 2 faint guide line.
 */

export const WIRE_SHAPES = ['laptop', 'rack', 'tower', 'rover'] as const;
export type WireShape = (typeof WIRE_SHAPES)[number];

type V = [number, number, number];
type Kind = 0 | 1 | 2;

const TAU = Math.PI * 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Outer reach every model is scaled to, in world units, so they all fill the hero the same way. */
const FIT_RADIUS = 1.75;

class Builder {
  private positions: number[] = [];
  private kinds: number[] = [];

  seg(a: V, b: V, kind: Kind = 0) {
    this.positions.push(...a, ...b);
    this.kinds.push(kind, kind);
  }

  poly(points: V[], closed = false, kind: Kind = 0) {
    for (let i = 0; i < points.length - 1; i++) this.seg(points[i], points[i + 1], kind);
    if (closed && points.length > 2) this.seg(points[points.length - 1], points[0], kind);
  }

  /** Axis-aligned box: centre and half-sizes. */
  box([x, y, z]: V, [hx, hy, hz]: V, kind: Kind = 0) {
    const p = (sx: number, sy: number, sz: number): V => [x + sx * hx, y + sy * hy, z + sz * hz];
    for (const sy of [-1, 1]) this.poly([p(-1, sy, -1), p(1, sy, -1), p(1, sy, 1), p(-1, sy, 1)], true, kind);
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.seg(p(sx, -1, sz), p(sx, 1, sz), kind);
  }

  /** Rectangle lying flat (constant y), from x0..x1 and z0..z1. */
  flatRect(y: number, x0: number, x1: number, z0: number, z1: number, kind: Kind = 0) {
    this.poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], true, kind);
  }

  /** Circle or arc. `plane` names the two axes it spans; angles in radians. */
  arc([x, y, z]: V, r: number, plane: 'xy' | 'xz', kind: Kind = 0, from = 0, to = TAU, steps = 36) {
    const points: V[] = [];
    for (let i = 0; i <= steps; i++) {
      const a = lerp(from, to, i / steps);
      const c = Math.cos(a) * r;
      const s = Math.sin(a) * r;
      points.push(plane === 'xy' ? [x + c, y + s, z] : [x + c, y, z + s]);
    }
    this.poly(points, false, kind);
  }

  /** Geometry centred on the origin and scaled to FIT_RADIUS, with drawing order and kinds. */
  build(): BufferGeometry {
    const vertices = this.kinds.length;
    const segments = vertices / 2;
    const order = new Float32Array(vertices);
    for (let i = 0; i < vertices; i++) order[i] = Math.floor(i / 2) / segments;

    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(this.positions), 3));
    geometry.setAttribute('aOrder', new BufferAttribute(order, 1));
    geometry.setAttribute('aKind', new BufferAttribute(new Float32Array(this.kinds), 1));
    geometry.center();
    geometry.computeBoundingSphere();
    const scale = FIT_RADIUS / (geometry.boundingSphere?.radius || 1);
    geometry.scale(scale, scale, scale);
    geometry.computeBoundingSphere();
    return geometry;
  }
}

/** Laptop: base with keyboard and trackpad, open lid with an editor full of code. */
function laptop(): Builder {
  const b = new Builder();
  const Y = -0.7;
  const W = 1.35;
  const FRONT = 0.85;
  const BACK = -0.75;
  const LID = 1.65;
  const TILT = 0.26; // lid leans back from vertical
  const up = Math.cos(TILT);
  const back = Math.sin(TILT);
  /** Point on the lid: s from hinge (0) to top (1), t across (−1…1), lifted toward the viewer. */
  const lid = (s: number, t: number, lift = 0): V => [t * W, Y + s * LID * up + lift * back, BACK - s * LID * back + lift * up];

  b.box([0, Y - 0.04, (FRONT + BACK) / 2], [W, 0.04, (FRONT - BACK) / 2]);

  // Keyboard: 12 × 5 keys, with a space bar across the middle of the front row.
  const KY = Y + 0.002;
  for (let r = 0; r < 5; r++) {
    const z = lerp(-0.55, 0.05, r / 4);
    for (let c = 0; c < 12; c++) {
      const x = lerp(-1.1, 1.1, c / 11);
      if (r === 4 && c >= 4 && c <= 7) {
        if (c === 4) b.flatRect(KY, lerp(-1.1, 1.1, 4 / 11) - 0.07, lerp(-1.1, 1.1, 7 / 11) + 0.07, z - 0.05, z + 0.05, 2);
        continue;
      }
      b.flatRect(KY, x - 0.07, x + 0.07, z - 0.05, z + 0.05, 2);
    }
  }
  b.flatRect(KY, -0.38, 0.38, 0.27, 0.72);

  // Lid, screen, and code lines.
  b.poly([lid(0, -1), lid(0, 1), lid(1, 1), lid(1, -1)], true);
  b.poly([lid(0.06, -0.94), lid(0.06, 0.94), lid(0.95, 0.94), lid(0.95, -0.94)], true, 2);
  const INDENT = [0, 1, 1, 2, 2, 3, 2, 1, 1, 2, 1, 0];
  const LENGTH = [0.55, 0.8, 0.35, 0.9, 0.6, 0.45, 0.75, 0.5, 0.85, 0.4, 0.3, 0.2];
  INDENT.forEach((indent, row) => {
    const s = lerp(0.86, 0.16, row / (INDENT.length - 1));
    const t0 = -0.8 + indent * 0.11;
    b.seg(lid(s, -0.9, 0.01), lid(s, -0.86, 0.01), 2); // line-number gutter
    b.seg(lid(s, t0, 0.01), lid(s, t0 + LENGTH[row] * 1.25, 0.01), 1);
  });
  return b;
}

/** Server rack: open frame holding eight servers, each with vents and status lights. */
function rack(): Builder {
  const b = new Builder();
  const W = 0.62;
  const D = 0.5;
  const BOTTOM = -1.45;
  const TOP = 1.35;
  const UNITS = 8;
  const unit = (TOP - BOTTOM) / UNITS;

  b.box([0, (TOP + BOTTOM) / 2, 0], [W, (TOP - BOTTOM) / 2, D]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.seg([sx * W * 0.85, BOTTOM, sz * D * 0.85], [sx * W * 0.85, BOTTOM - 0.1, sz * D * 0.85]);

  for (let u = 0; u < UNITS; u++) {
    const y0 = BOTTOM + u * unit + 0.05;
    const y1 = y0 + unit - 0.1;
    const yMid = (y0 + y1) / 2;
    b.poly([[-W + 0.06, y0, D], [W - 0.06, y0, D], [W - 0.06, y1, D], [-W + 0.06, y1, D]], true);
    for (const sx of [-1, 1]) b.seg([sx * W, y0 - 0.05, -D], [sx * W, y0 - 0.05, D], 2); // shelf rails
    for (let v = 0; v < 6; v++) {
      const x = lerp(0.02, 0.46, v / 5);
      b.seg([x, y0 + 0.07, D], [x, y1 - 0.07, D], 2); // vents
    }
    for (let led = 0; led < 3; led++) {
      const x = -W + 0.16 + led * 0.1;
      b.poly([[x - 0.025, yMid - 0.025, D], [x + 0.025, yMid - 0.025, D], [x + 0.025, yMid + 0.025, D], [x - 0.025, yMid + 0.025, D]], true, 1);
    }
  }
  return b;
}

/** Cell tower: tapering lattice mast, three antenna panels, and signal arcs leaving each one. */
function tower(): Builder {
  const b = new Builder();
  const BASE = -1.5;
  const TOP = 0.95;
  const SECTIONS = 6;
  const half = (y: number) => lerp(0.42, 0.09, (y - BASE) / (TOP - BASE));
  const corner = (k: number, y: number): V => {
    const w = half(y);
    return [k === 0 || k === 3 ? w : -w, y, k < 2 ? w : -w];
  };

  b.arc([0, BASE, 0], 1.3, 'xz', 2, 0, TAU, 48);
  for (let k = 0; k < 4; k++) b.seg(corner(k, BASE), corner(k, TOP));
  for (let s = 0; s <= SECTIONS; s++) {
    const y = lerp(BASE, TOP, s / SECTIONS);
    b.poly([0, 1, 2, 3].map((k) => corner(k, y)), true);
  }
  for (let s = 0; s < SECTIONS; s++) {
    const y0 = lerp(BASE, TOP, s / SECTIONS);
    const y1 = lerp(BASE, TOP, (s + 1) / SECTIONS);
    for (let k = 0; k < 4; k++) {
      const next = (k + 1) % 4;
      if (s % 2 === 0) b.seg(corner(k, y0), corner(next, y1));
      else b.seg(corner(next, y0), corner(k, y1));
    }
  }
  b.seg([0, TOP, 0], [0, TOP + 0.5, 0]);

  // Antenna panels, and the signal they send.
  const ANTENNA_Y = TOP - 0.2;
  for (let i = 0; i < 3; i++) {
    const a = 0.6 + (i * TAU) / 3;
    const out: V = [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2];
    const across: V = [-Math.sin(a) * 0.09, 0, Math.cos(a) * 0.09];
    const p = (sa: number, sy: number): V => [out[0] + across[0] * sa, ANTENNA_Y + sy * 0.22, out[2] + across[2] * sa];
    b.poly([p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)], true);
    for (let ring = 1; ring <= 3; ring++) b.arc([0, ANTENNA_Y, 0], 0.35 + ring * 0.32, 'xz', 1, a - 0.45, a + 0.45, 12);
  }
  return b;
}

/** Rover: chassis and deck on four spoked wheels, a LIDAR unit with beams, and an antenna. */
function rover(): Builder {
  const b = new Builder();
  const GROUND = -0.92;
  const R = 0.3;

  b.arc([0, GROUND, 0], 1.45, 'xz', 2, 0, TAU, 48);
  b.box([0, -0.35, 0], [0.85, 0.16, 0.46]);
  b.box([-0.2, -0.1, 0], [0.45, 0.09, 0.32]);
  b.box([0.88, -0.32, 0], [0.03, 0.06, 0.22]); // camera bar

  for (const x of [-0.55, 0.55]) {
    for (const z of [-0.6, 0.6]) {
      const y = GROUND + R;
      const outer = z + Math.sign(z) * 0.08;
      const inner = z - Math.sign(z) * 0.08;
      b.arc([x, y, outer], R, 'xy', 0, 0, TAU, 28);
      b.arc([x, y, inner], R, 'xy', 0, 0, TAU, 28);
      for (let t = 0; t < 8; t++) {
        const a = (t / 8) * TAU;
        b.seg([x + Math.cos(a) * R, y + Math.sin(a) * R, inner], [x + Math.cos(a) * R, y + Math.sin(a) * R, outer], 2);
      }
      b.arc([x, y, outer], 0.09, 'xy', 0, 0, TAU, 12);
      for (let s = 0; s < 5; s++) {
        const a = (s / 5) * TAU;
        b.seg([x + Math.cos(a) * 0.09, y + Math.sin(a) * 0.09, outer], [x + Math.cos(a) * R * 0.92, y + Math.sin(a) * R * 0.92, outer]);
      }
    }
  }

  // LIDAR: post, a small drum, a glowing scan ring, and beams down to the ground.
  b.seg([0.45, -0.19, 0], [0.45, 0.06, 0]);
  b.arc([0.45, 0.06, 0], 0.16, 'xz', 0, 0, TAU, 20);
  b.arc([0.45, 0.22, 0], 0.16, 'xz', 0, 0, TAU, 20);
  for (let v = 0; v < 6; v++) {
    const a = (v / 6) * TAU;
    b.seg([0.45 + Math.cos(a) * 0.16, 0.06, Math.sin(a) * 0.16], [0.45 + Math.cos(a) * 0.16, 0.22, Math.sin(a) * 0.16]);
  }
  b.arc([0.45, 0.14, 0], 0.17, 'xz', 1, 0, TAU, 20);
  for (let beam = 0; beam < 7; beam++) {
    const a = -0.9 + beam * 0.3;
    b.seg([0.45, 0.14, 0], [0.45 + Math.cos(a) * 1.3, GROUND, Math.sin(a) * 1.3], 1);
  }

  b.seg([-0.55, -0.01, 0.25], [-0.55, 0.72, 0.25]);
  b.arc([-0.55, 0.72, 0.25], 0.04, 'xz', 1, 0, TAU, 10);
  return b;
}

const BUILDERS: Record<WireShape, () => Builder> = { laptop, rack, tower, rover };

export function createWireframes(): Record<WireShape, BufferGeometry> {
  return Object.fromEntries(WIRE_SHAPES.map((shape) => [shape, BUILDERS[shape]().build()])) as Record<WireShape, BufferGeometry>;
}
