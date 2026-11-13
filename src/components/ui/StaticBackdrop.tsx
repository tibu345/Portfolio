/**
 * Soft glow and grid behind the hero. It is the whole backdrop when the WebGL scene is off
 * (reduced motion, weak device, still loading) and a quiet base layer under it otherwise.
 */
export default function StaticBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute left-1/2 top-[-20%] h-[70svh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.88_0.16_200/0.14),transparent)] lg:left-[72%]" />
      <div className="bg-grid absolute inset-0" />
    </div>
  );
}
