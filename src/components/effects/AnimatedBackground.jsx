export default function AnimatedBackground() {
  return (
    <>
      {/* Deep neutral base background */}
      <div aria-hidden="true" className="fixed inset-0 -z-[6] bg-background-deep" />

      {/* Subtle, refined ambient gradient lighting (replaces radioactive neon blur blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-[6] overflow-hidden"
      >
        {/* Soft top-center ambient halo (Linear / Vercel style) */}
        <div className="absolute -top-32 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.12),transparent_70%)]" />

        {/* Subtle cool accent on top-right */}
        <div className="absolute top-1/4 -right-40 h-[450px] w-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.06),transparent_65%)]" />

        {/* Subtle warm/emerald undertone near mid-bottom */}
        <div className="absolute top-2/3 -left-40 h-[500px] w-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_65%)]" />
      </div>

      {/* Subtle, elegant grid with soft radial fade */}
      <div
        aria-hidden="true"
        className="bg-grid bg-grid-fade pointer-events-none fixed inset-0 -z-[6] opacity-70"
      />

      {/* Very faint tactile noise texture */}
      <div
        aria-hidden="true"
        className="bg-noise pointer-events-none fixed inset-0 -z-[6] opacity-[0.025] mix-blend-overlay"
      />
    </>
  )
}
