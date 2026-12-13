/** Engineering-paper dot grid and a faint accent glow behind the hero. */
export default function StaticBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute -right-[10%] -top-[15%] h-[60svh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_12%,transparent),transparent)]" />
    </div>
  );
}
