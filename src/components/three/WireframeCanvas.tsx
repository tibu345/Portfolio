import { Canvas } from '@react-three/fiber';
import { useInView } from 'motion/react';
import { useRef, useState, useSyncExternalStore } from 'react';
import { cn } from '@/lib/utils';
import Wireframe from './Wireframe';

function useTabVisible(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      document.addEventListener('visibilitychange', onChange);
      return () => document.removeEventListener('visibilitychange', onChange);
    },
    () => document.visibilityState === 'visible',
    () => true,
  );
}

/** WebGL canvas filling its parent (the hero's object area). It stops rendering while off screen. */
export default function WireframeCanvas() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const tabVisible = useTabVisible();
  const [ready, setReady] = useState(false);

  return (
    <div ref={ref} aria-hidden className={cn('pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 print:hidden', ready && 'opacity-100')}>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 34 }}
        gl={{ antialias: true, alpha: true }}
        frameloop={inView && tabVisible ? 'always' : 'never'}
        onCreated={() => setReady(true)}
      >
        <Wireframe />
      </Canvas>
    </div>
  );
}
