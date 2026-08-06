import Particles from './Particles'

export default function AnimatedBackground() {
  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 -z-[6] bg-background-deep" />
      <div
        aria-hidden="true"
        className="bg-grid bg-grid-fade fixed inset-0 -z-[6]"
      />
      <div
        aria-hidden="true"
        className="animate-blob fixed -top-32 -left-32 -z-[6] size-[34rem] rounded-full bg-primary/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="animate-blob-alt fixed top-1/3 -right-40 -z-[6] size-[36rem] rounded-full bg-secondary/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-pulse-glow fixed -bottom-40 left-1/4 -z-[6] size-[30rem] rounded-full bg-accent/10 blur-[140px]"
      />
      <Particles />
      <div
        aria-hidden="true"
        className="bg-noise fixed inset-0 -z-[6] opacity-[0.035] mix-blend-overlay"
      />
    </>
  )
}
