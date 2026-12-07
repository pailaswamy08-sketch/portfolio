export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#060810]"
    >
      {/* Subtle engineering grid */}
      <div className="bg-grid-pattern absolute inset-0 opacity-70" />

      {/* Top radial navy-purple wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(59, 130, 246, 0.14), rgba(139, 92, 246, 0.08) 45%, transparent 75%)',
        }}
      />

      {/* Floating ambient orbs */}
      <div className="animate-float-slow absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full bg-violet-600/12 blur-[120px]" />
      <div className="animate-float-slower absolute top-[38%] -right-32 h-[460px] w-[460px] rounded-full bg-blue-600/12 blur-[130px]" />
      <div className="animate-float-slow absolute -bottom-32 left-[22%] h-[380px] w-[380px] rounded-full bg-indigo-500/10 blur-[120px]" />
    </div>
  );
}
