/**
 * Particle targets for the background scene. Every generator returns `count` xyz triples, and each
 * particle picks its role at random (never by index range), so any prefix of the buffer is still a
 * fair sample of the whole shape. That lets the scene draw fewer particles on slow devices.
 */

export const SHAPE_NAMES = ['core', 'chip', 'field', 'network', 'globe'] as const;
export type ShapeName = (typeof SHAPE_NAMES)[number];

type Rand = () => number;
type Vec3 = [number, number, number];

/** Small deterministic PRNG so the scene looks the same on every visit. */
function mulberry32(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const jitter = (rand: Rand, amount: number) => (rand() - 0.5) * 2 * amount;

function fill(count: number, seed: number, point: (rand: Rand, i: number) => Vec3): Float32Array {
  const rand = mulberry32(seed);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) out.set(point(rand, i), i * 3);
  return out;
}

function onSphere(rand: Rand, radius: number): Vec3 {
  const z = rand() * 2 - 1;
  const theta = rand() * TAU;
  const r = Math.sqrt(1 - z * z);
  return [r * Math.cos(theta) * radius, z * radius, r * Math.sin(theta) * radius];
}

/** Hero: a shell with three tilted orbit rings. */
function core(count: number): Float32Array {
  const tilts = [0.5, -0.9, 1.4];
  return fill(count, 11, (rand) => {
    if (rand() < 0.68) return onSphere(rand, 1.35 + jitter(rand, 0.05));
    const tilt = tilts[Math.floor(rand() * tilts.length)];
    const angle = rand() * TAU;
    const radius = 1.9 + jitter(rand, 0.03);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return [x, y * Math.cos(tilt), y * Math.sin(tilt)];
  });
}

/** Skills: a chip seen from above. Die lattice, pins on each side, and traces running outward. */
function chip(count: number): Float32Array {
  const DIE = 0.9;
  const PINS = 9;
  const LINES = 12;
  /** Rotate a point defined for the right-hand side onto one of the four sides. */
  const toSide = (side: number, x: number, y: number): Vec3 => {
    const z = 0;
    if (side === 0) return [x, y, z];
    if (side === 1) return [-y, x, z];
    if (side === 2) return [-x, -y, z];
    return [y, -x, z];
  };

  return fill(count, 23, (rand) => {
    const role = rand();
    if (role < 0.34) {
      // Die surface: points snapped to a lattice of fine lines.
      const along = jitter(rand, DIE);
      const line = (Math.round(rand() * LINES) / LINES) * 2 * DIE - DIE;
      return rand() < 0.5 ? [along, line, 0.04] : [line, along, 0.04];
    }
    if (role < 0.44) {
      // Die outline.
      return toSide(Math.floor(rand() * 4), DIE, jitter(rand, DIE));
    }
    const side = Math.floor(rand() * 4);
    const pin = Math.floor(rand() * PINS);
    const pinY = lerp(-DIE * 0.85, DIE * 0.85, pin / (PINS - 1));
    if (role < 0.62) {
      // Pin: short straight leg leaving the die.
      return toSide(side, lerp(DIE, DIE + 0.32, rand()), pinY + jitter(rand, 0.012));
    }
    // Trace: straight run, then a 45° bend that fans the traces out, then straight again.
    const fan = pinY * 0.9;
    const t = rand() * 3;
    if (t < 1) return toSide(side, lerp(DIE + 0.32, DIE + 0.7, t), pinY);
    if (t < 2) return toSide(side, lerp(DIE + 0.7, DIE + 0.7 + Math.abs(fan), t - 1), lerp(pinY, pinY + fan, t - 1));
    return toSide(side, lerp(DIE + 0.7 + Math.abs(fan), 3.1, t - 2), pinY + fan);
  });
}

/** Projects: a wide, sparse field that stays out of the way of the cards. */
function field(count: number): Float32Array {
  return fill(count, 37, (rand) => [jitter(rand, 6), jitter(rand, 3.8), jitter(rand, 2.2) - 1.8]);
}

/** Experience: a small feed-forward network. Nodes are clusters; edges are lines of particles. */
function network(count: number): Float32Array {
  const layers = [4, 6, 6, 3];
  const nodes: Vec3[][] = layers.map((size, layer) => {
    const x = lerp(-2.1, 2.1, layer / (layers.length - 1));
    return Array.from({ length: size }, (_, i): Vec3 => [x, lerp(-1.25, 1.25, size === 1 ? 0.5 : i / (size - 1)) * (size / 6 + 0.35), 0]);
  });

  return fill(count, 41, (rand) => {
    if (rand() < 0.22) {
      const column = nodes[Math.floor(rand() * layers.length)];
      const node = column[Math.floor(rand() * column.length)];
      const [x, y, z] = onSphere(rand, 0.11 * Math.cbrt(rand()));
      return [node[0] + x, node[1] + y, node[2] + z];
    }
    const layer = Math.floor(rand() * (layers.length - 1));
    const node = nodes[layer][Math.floor(rand() * nodes[layer].length)];
    const next = nodes[layer + 1][Math.floor(rand() * nodes[layer + 1].length)];
    const t = rand();
    return [lerp(node[0], next[0], t), lerp(node[1], next[1], t), jitter(rand, 0.01)];
  });
}

/** Where the highlighted marker sits on the globe: Beirut, 33.9°N 35.5°E. */
const MARKER = { lat: (33.9 * Math.PI) / 180, lon: (35.5 * Math.PI) / 180 };
const GLOBE_RADIUS = 1.5;

function latLon(lat: number, lon: number, radius: number): Vec3 {
  return [radius * Math.cos(lat) * Math.sin(lon), radius * Math.sin(lat), radius * Math.cos(lat) * Math.cos(lon)];
}

/** Every Nth particle is a marker particle; they gather on Beirut when the globe forms. */
export const MARKER_EVERY = 60;

/** Contact: a wireframe globe (meridians and parallels) with a faint surface fill. */
function globe(count: number): Float32Array {
  const MERIDIANS = 16;
  const PARALLELS = 9;
  return fill(count, 53, (rand, i) => {
    if (i % MARKER_EVERY === 0) {
      const spread = 0.04 * Math.sqrt(rand());
      const angle = rand() * TAU;
      return latLon(MARKER.lat + Math.sin(angle) * spread, MARKER.lon + Math.cos(angle) * spread, GLOBE_RADIUS + 0.02);
    }
    const role = rand();
    if (role < 0.4) {
      const lon = (Math.floor(rand() * MERIDIANS) / MERIDIANS) * TAU;
      return latLon(lerp(-Math.PI / 2, Math.PI / 2, rand()), lon, GLOBE_RADIUS);
    }
    if (role < 0.75) {
      const lat = lerp(-Math.PI / 2, Math.PI / 2, (Math.floor(rand() * PARALLELS) + 1) / (PARALLELS + 1));
      return latLon(lat, rand() * TAU, GLOBE_RADIUS);
    }
    return onSphere(rand, GLOBE_RADIUS - 0.02);
  });
}

const GENERATORS: Record<ShapeName, (count: number) => Float32Array> = { core, chip, field, network, globe };

export function createShapes(count: number): Record<ShapeName, Float32Array> {
  return Object.fromEntries(SHAPE_NAMES.map((name) => [name, GENERATORS[name](count)])) as Record<ShapeName, Float32Array>;
}

/** Per-particle random value in [0, 1), used to stagger the morph and vary size and twinkle. */
export function createSeeds(count: number): Float32Array {
  const rand = mulberry32(97);
  return Float32Array.from({ length: count }, () => rand());
}
