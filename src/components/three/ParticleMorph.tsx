import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2, Vector3 } from 'three';
import { useSceneStage } from '@/hooks/useSceneStage';
import { cssVarToRgb } from '@/lib/three/color';
import { HERO_SPHERE_ANCHOR_ID, HERO_TERMINAL_ID, heroSignal } from '@/lib/sceneSignal';
import { MARKER_EVERY, SHAPE_NAMES, createSeeds, createShapes } from '@/lib/three/shapes';

const SHAPES = SHAPE_NAMES.length;
const LAST = SHAPES - 1;

/** Below this frame rate (measured after warm-up) the scene drops half of its particles, once. */
const MIN_FPS = 34;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uStage;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uBirth;             // 0 = nothing yet, 1 = fully generated
  uniform vec3 uOrigin;             // where particles are born (the hero terminal)
  uniform vec2 uRot[${SHAPES}];     // yaw, pitch per shape
  uniform vec3 uOffset[${SHAPES}];
  uniform float uScale[${SHAPES}];
  uniform float uAlpha[${SHAPES}];

  attribute vec3 aChip;
  attribute vec3 aField;
  attribute vec3 aNetwork;
  attribute vec3 aGlobe;
  attribute float aSeed;
  attribute float aMark;

  varying float vAlpha;
  varying float vHot;

  vec3 shape(int i) {
    if (i == 0) return position; // core
    if (i == 1) return aChip;
    if (i == 2) return aField;
    if (i == 3) return aNetwork;
    return aGlobe;
  }

  // Each shape is rotated and placed in its own frame before blending, so a spinning shape
  // never has to "unwind" on its way to a still one.
  vec3 place(int i) {
    vec3 p = shape(i) * uScale[i];
    float cy = cos(uRot[i].x), sy = sin(uRot[i].x);
    p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
    float cx = cos(uRot[i].y), sx = sin(uRot[i].y);
    p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
    return p + uOffset[i];
  }

  // Travelling highlights: outward along the chip's traces, left to right through the network.
  float pulse(int i) {
    vec3 p = shape(i);
    if (i == 1) return smoothstep(0.8, 1.0, sin(length(p.xy) * 5.0 - uTime * 2.2));
    if (i == 3) return smoothstep(0.8, 1.0, sin(p.x * 3.5 - uTime * 2.6 + aSeed * 0.6));
    return 0.0;
  }

  void main() {
    float s = clamp(uStage, 0.0, ${LAST}.0);
    int i = int(min(floor(s), ${LAST - 1}.0));
    float f = s - float(i);

    // Particles leave one at a time rather than all together.
    float t = clamp(f * 1.5 - aSeed * 0.5, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);

    vec3 p = mix(place(i), place(i + 1), t);
    float mid = sin(t * 3.14159265);
    p += mid * 0.35 * vec3(sin(aSeed * 50.0 + uTime), cos(aSeed * 80.0 + uTime * 0.8), sin(aSeed * 120.0));
    p += 0.012 * vec3(sin(uTime * 0.9 + aSeed * 30.0), cos(uTime * 0.7 + aSeed * 60.0), 0.0);

    // Birth: each particle shoots out of the terminal and settles into place.
    float b = clamp(uBirth * 1.7 - aSeed * 0.7, 0.0, 1.0);
    b = 1.0 - pow(1.0 - b, 3.0);
    vec3 spray = 0.5 * vec3(sin(aSeed * 71.0), cos(aSeed * 113.0), sin(aSeed * 37.0));
    p = mix(uOrigin + spray * b * (1.0 - b) * 4.0, p, b);

    float hot = mix(pulse(i), pulse(i + 1), t);
    float mark = aMark * smoothstep(${LAST}.0 - 0.4, ${LAST}.0, s) * (0.7 + 0.3 * sin(uTime * 3.0));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    // Smaller shapes get smaller particles, or they clump into a solid blob.
    float shrink = clamp(mix(uScale[i], uScale[i + 1], t), 0.55, 1.0);
    gl_PointSize = uSize * uPixelRatio * shrink * (0.6 + aSeed * 0.8) * (1.0 + hot * 1.2 + mark * 0.8) / -mv.z;

    float twinkle = 0.75 + 0.25 * sin(uTime * 1.7 + aSeed * 90.0);
    // Particles in flight between two shapes are dimmed so they never flare across the text.
    vAlpha = mix(uAlpha[i], uAlpha[i + 1], t) * twinkle * (1.0 + hot) * (1.0 - 0.6 * mid) * smoothstep(0.0, 0.12, b);
    vHot = max(hot, mark);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;
  varying float vHot;

  void main() {
    float alpha = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5)) * vAlpha;
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(mix(uColor, vec3(1.0), vHot * 0.6), alpha);
  }
`;

function createPoints(count: number) {
  const shapes = createShapes(count);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(shapes.core, 3));
  geometry.setAttribute('aChip', new BufferAttribute(shapes.chip, 3));
  geometry.setAttribute('aField', new BufferAttribute(shapes.field, 3));
  geometry.setAttribute('aNetwork', new BufferAttribute(shapes.network, 3));
  geometry.setAttribute('aGlobe', new BufferAttribute(shapes.globe, 3));
  geometry.setAttribute('aSeed', new BufferAttribute(createSeeds(count), 1));
  geometry.setAttribute('aMark', new BufferAttribute(Float32Array.from({ length: count }, (_, i) => (i % MARKER_EVERY === 0 ? 1 : 0)), 1));

  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uStage: { value: 0 },
      uSize: { value: 26 },
      uPixelRatio: { value: 1 },
      uBirth: { value: 0 },
      uOrigin: { value: new Vector3() },
      uColor: { value: new Vector3(...cssVarToRgb('--color-primary', [0.25, 0.9, 0.95])) },
      uRot: { value: SHAPE_NAMES.map(() => new Vector2()) },
      uOffset: { value: SHAPE_NAMES.map(() => new Vector3()) },
      uScale: { value: SHAPE_NAMES.map(() => 1) },
      uAlpha: { value: SHAPE_NAMES.map(() => 1) },
    },
  });

  const points = new Points(geometry, material);
  // The bounding volume only knows about the first shape, so never cull.
  points.frustumCulled = false;
  return points;
}

/** One cloud of particles that takes a different form for each section of the page. */
export default function ParticleMorph({ count }: { count: number }) {
  const points = useMemo(() => createPoints(count), [count]);
  const getStage = useSceneStage();
  const viewport = useThree((state) => state.viewport);

  const stage = useRef<number | null>(null);
  const pointer = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const perf = useRef({ elapsed: 0, frames: 0, time: 0, degraded: false });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(
    () => () => {
      points.geometry.dispose();
      points.material.dispose();
    },
    [points],
  );

  useFrame((state, rawDelta) => {
    // A long gap means the tab was in the background; do not fast-forward through it.
    const delta = Math.min(rawDelta, 0.1);
    const { uniforms } = points.material;
    const time = (uniforms.uTime.value += delta);
    const ease = 1 - Math.exp(-delta * 4);

    const target = getStage();
    stage.current = stage.current === null ? target : stage.current + (target - stage.current) * ease;
    uniforms.uStage.value = stage.current;
    uniforms.uPixelRatio.value = state.viewport.dpr;

    // The sphere is the terminal's output: hold it back until the last command has run, unless the
    // visitor has already scrolled on (then the later shapes must not be missing).
    const born = heroSignal.terminalFinished || stage.current > 0.35;
    uniforms.uBirth.value = Math.min(1, Math.max(0, uniforms.uBirth.value + (born ? delta / 2.4 : -delta * 3)));

    // DOM pixels → world units on the z = 0 plane.
    const unit = viewport.height / window.innerHeight;
    const toWorld = (rect: DOMRect, out: Vector3) =>
      out.set((rect.left + rect.width / 2 - window.innerWidth / 2) * unit, (window.innerHeight / 2 - rect.top - rect.height / 2) * unit, 0);

    const p = pointer.current;
    p.x += (p.targetX - p.x) * ease;
    p.y += (p.targetY - p.y) * ease;

    // Layout: beside the text on wide screens, behind it (smaller and fainter) on narrow ones.
    const wide = viewport.width / viewport.height > 1.15;
    const fit = Math.min(1, viewport.width / 4.4);
    const dim = wide ? 1 : 0.6;
    const yaw = p.x * 0.25;
    const pitch = p.y * 0.15;

    const rot = uniforms.uRot.value as Vector2[];
    const offset = uniforms.uOffset.value as Vector3[];
    const scale = uniforms.uScale.value as number[];
    const alpha = uniforms.uAlpha.value as number[];

    // core
    rot[0].set(time * 0.16 + yaw, 0.25 + pitch);
    // The core sits on its anchor box in the hero (and scrolls away with it).
    const anchor = stage.current < 1 ? document.getElementById(HERO_SPHERE_ANCHOR_ID)?.getBoundingClientRect() : undefined;
    if (anchor) {
      toWorld(anchor, offset[0]);
      // The orbit rings reach 1.9 units; let them spill a little past the box.
      scale[0] = Math.min(1.1, (Math.min(anchor.width, anchor.height) * 0.62 * unit) / 1.9);
    }
    alpha[0] = wide ? 0.95 : 0.6;
    const terminal = uniforms.uBirth.value < 1 ? document.getElementById(HERO_TERMINAL_ID)?.getBoundingClientRect() : undefined;
    if (terminal) toWorld(terminal, uniforms.uOrigin.value as Vector3);
    // chip: lying back like a board on a desk
    rot[1].set(Math.sin(time * 0.25) * 0.3 + yaw, -0.95 + pitch);
    offset[1].set(0, -0.1, 0);
    scale[1] = fit;
    alpha[1] = 0.75 * dim;
    // field
    rot[2].set(time * 0.02 + yaw * 0.4, pitch * 0.4);
    offset[2].set(0, 0, 0);
    scale[2] = 1;
    alpha[2] = 0.4 * dim;
    // network
    rot[3].set(Math.sin(time * 0.22) * 0.35 + yaw, pitch);
    offset[3].set(0, 0, 0);
    scale[3] = fit;
    alpha[3] = 0.75 * dim;
    // globe: Beirut (35.5°E) turned toward the viewer, drifting a little either way
    rot[4].set(-0.62 + Math.sin(time * 0.18) * 0.45 + yaw, 0.38 + pitch);
    offset[4].set(wide ? viewport.width * 0.36 : 0, wide ? -0.1 : -viewport.height * 0.18, 0);
    scale[4] = wide ? 1.25 : fit;
    alpha[4] = wide ? 1 : 0.6;

    // One-time quality drop for devices that cannot keep up.
    const m = perf.current;
    m.elapsed += rawDelta;
    if (!m.degraded && m.elapsed > 1.5) {
      m.frames += 1;
      m.time += rawDelta;
      if (m.frames === 90) {
        if (m.frames / m.time < MIN_FPS) {
          points.geometry.setDrawRange(0, Math.floor(count / 2));
          uniforms.uSize.value *= 1.3;
        }
        m.degraded = true;
      }
    }
  });

  return <primitive object={points} />;
}
