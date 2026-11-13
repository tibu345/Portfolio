import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 };
const MAX_TILT = 7; // degrees

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

/** Tilts its content toward the pointer in 3D, with a soft highlight that follows it. */
export default function TiltCard({ children, className }: TiltCardProps) {
  const enabled = useMediaQuery('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useSpring(0, SPRING);
  const glare = useMotionTemplate`radial-gradient(22rem circle at ${glareX}% ${glareY}%, oklch(1 0 0 / 0.09), transparent 65%)`;

  if (!enabled) return <div className={className}>{children}</div>;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    rotateY.set((x - 0.5) * 2 * MAX_TILT);
    rotateX.set((0.5 - y) * 2 * MAX_TILT);
    glareX.set(x * 100);
    glareY.set(y * 100);
    glareOpacity.set(1);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  return (
    <div className={cn('[perspective:1000px]', className)} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div className="relative h-full" style={{ rotateX, rotateY }}>
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 rounded-3xl" style={{ background: glare, opacity: glareOpacity }} />
      </motion.div>
    </div>
  );
}
