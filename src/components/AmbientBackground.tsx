export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070e]"
    >
      {/* Subtle engineering grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-65" />

      {/* Top radial navy-purple aurora wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.09) 45%, transparent 75%)',
        }}
      />

      {/* Floating ambient orbs */}
      <div className="animate-float-slow absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[120px]" />
      <div className="animate-float-slower absolute top-[38%] -right-32 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[130px]" />
      <div className="animate-float-slow absolute -bottom-32 left-[22%] h-[380px] w-[380px] rounded-full bg-cyan-500/8 blur-[120px]" />
    </div>
  );
}
