export function GlobalAnimatedBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh overflow-hidden select-none md:inset-0 md:h-auto"
    >
      <div className="global-bg-gradient" />
      <div className="global-bg-dot-grid" />
      <div className="global-bg-glow-blue" />
      <div className="global-bg-glow-orange" />
      <div className="global-bg-glow-deep-blue hidden md:block" />
    </div>
  );
}
