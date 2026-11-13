import { Canvas } from '@react-three/fiber';
import { useState, useSyncExternalStore } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';
import ParticleMorph from './ParticleMorph';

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

/** Full-viewport WebGL layer that sits behind the page. Purely decorative. */
export default function SceneCanvas() {
  const [ready, setReady] = useState(false);
  const tabVisible = useTabVisible();
  const coarsePointer = useMediaQuery('(pointer: coarse)');

  return (
    <div aria-hidden className={cn('pointer-events-none fixed inset-0 -z-10 opacity-0 transition-opacity duration-1000 print:hidden', ready && 'opacity-100')}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
        frameloop={tabVisible ? 'always' : 'never'}
        onCreated={() => setReady(true)}
      >
        <ParticleMorph count={coarsePointer ? 5000 : 12000} />
      </Canvas>
    </div>
  );
}
