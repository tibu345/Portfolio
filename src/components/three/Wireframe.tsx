import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { AdditiveBlending, Group, LineSegments, NormalBlending, ShaderMaterial, Vector3 } from 'three';
import { heroSignal } from '@/lib/sceneSignal';
import { getTheme, subscribeTheme } from '@/lib/theme';
import { cssVarToRgb } from '@/lib/three/color';
import { createWireframes, type WireShape } from '@/lib/three/wireframes';

/** Seconds to draw a model in, and to erase it before the next one. */
const DRAW_SECONDS = 2.2;
const ERASE_SECONDS = 0.7;

const vertexShader = /* glsl */ `
  attribute float aOrder;
  attribute float aKind;
  uniform float uDraw;      // 0 = nothing drawn, 1 = whole model drawn
  uniform float uDrawing;   // 1 while drawing or erasing, so the pen tip glows
  uniform float uTime;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    float shown = clamp((uDraw - aOrder) / 0.012, 0.0, 1.0);
    float faint = step(1.5, aKind);
    float live = step(0.5, aKind) * (1.0 - faint);

    // Live details pulse in sequence; the most recently drawn lines glow like a pen tip.
    float pulse = live * (0.5 + 0.5 * sin(uTime * 2.6 - aOrder * 70.0));
    float tip = uDrawing * shown * (1.0 - clamp((uDraw - aOrder) / 0.08, 0.0, 1.0));

    vAlpha = shown * mix(0.9, 0.3, faint);
    vGlow = max(pulse, tip);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uHot;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    gl_FragColor = vec4(mix(uColor, uHot, vGlow * 0.75), vAlpha * (0.8 + 0.4 * vGlow));
  }
`;

/** Lines glow (additive) on the dark theme; on the light theme they are drawn as ordinary dark ink. */
function applyTheme(material: ShaderMaterial) {
  const light = getTheme() === 'light';
  const [r, g, b] = cssVarToRgb('--accent', light ? [0.1, 0.45, 0.55] : [0.45, 0.85, 0.92]);
  (material.uniforms.uColor.value as Vector3).set(r, g, b);
  (material.uniforms.uHot.value as Vector3).set(...((light ? [r * 0.4, g * 0.4, b * 0.4] : [1, 1, 1]) as [number, number, number]));
  material.blending = light ? NormalBlending : AdditiveBlending;
  material.needsUpdate = true;
}

/** The hero's line-art model. It draws itself in, sways gently, and redraws as a new model when asked. */
export default function Wireframe() {
  const geometries = useMemo(createWireframes, []);
  const material = useMemo(() => {
    const m = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uDraw: { value: 0 },
        uDrawing: { value: 1 },
        uTime: { value: 0 },
        uColor: { value: new Vector3() },
        uHot: { value: new Vector3(1, 1, 1) },
      },
    });
    applyTheme(m);
    return m;
  }, []);

  const group = useRef<Group>(null);
  const lines = useRef<LineSegments>(null);
  const shown = useRef<WireShape>(heroSignal.shape);
  const erasing = useRef(false);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => subscribeTheme(() => applyTheme(material)), [material]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(
    () => () => {
      Object.values(geometries).forEach((g) => g.dispose());
      material.dispose();
    },
    [geometries, material],
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);
    const u = material.uniforms;
    const time = (u.uTime.value += delta);

    // Erase, swap, redraw when the caption asks for a different model.
    if (heroSignal.shape !== shown.current) erasing.current = true;
    if (erasing.current) {
      u.uDraw.value = Math.max(0, u.uDraw.value - delta / ERASE_SECONDS);
      if (u.uDraw.value === 0) {
        shown.current = heroSignal.shape;
        if (lines.current) lines.current.geometry = geometries[shown.current];
        erasing.current = false;
      }
    } else {
      u.uDraw.value = Math.min(1, u.uDraw.value + delta / DRAW_SECONDS);
    }
    u.uDrawing.value = erasing.current || u.uDraw.value < 1 ? 1 : 0;

    // A slow sway around a three-quarter view, leaning a little toward the pointer.
    const p = pointer.current;
    const ease = 1 - Math.exp(-delta * 3);
    p.x += (p.tx - p.x) * ease;
    p.y += (p.ty - p.y) * ease;
    if (group.current) {
      group.current.rotation.y = -0.55 + Math.sin(time * 0.3) * 0.4 + p.x * 0.25;
      group.current.rotation.x = 0.28 + p.y * 0.1;
    }
  });

  return (
    <group ref={group}>
      <lineSegments ref={lines} geometry={geometries[shown.current]} material={material} frustumCulled={false} />
    </group>
  );
}
