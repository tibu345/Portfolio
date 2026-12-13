import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from 'react';
import { useSceneEnabled } from '@/hooks/useSceneEnabled';

const WireframeCanvas = lazy(() => import('./WireframeCanvas'));

/** The scene is decoration: if it fails to load or WebGL dies, drop it and keep the page. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Loads the hero wireframe after first paint, and only on devices that can run it. Fills its parent. */
export default function Scene() {
  const enabled = useSceneEnabled();
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(() => setIdle(true), { timeout: 1200 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(() => setIdle(true), 200);
    return () => clearTimeout(id);
  }, [enabled]);

  if (!enabled || !idle) return null;

  return (
    <SceneBoundary>
      <Suspense fallback={null}>
        <WireframeCanvas />
      </Suspense>
    </SceneBoundary>
  );
}
