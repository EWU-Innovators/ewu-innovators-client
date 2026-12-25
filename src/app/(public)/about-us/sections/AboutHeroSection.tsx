export function AboutHeroSection() {
  return (
    <section className="relative flex min-h-[72vh] flex-col justify-center overflow-hidden px-[var(--pad)] pt-36 pb-20">
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 60px 60px, linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 60px 60px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 30%, #000 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 30%, #000 20%, transparent 75%)",
        }}
      />
      <div className="pointer-events-none absolute -top-24 left-1/2 z-0 aspect-square w-[min(70vw,760px)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(var(--cy-rgb),0.18),transparent_62%)] blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <span className="about-hero-fade mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 font-mo text-xs text-mut">
          <span className="h-1.5 w-1.5 rounded-full bg-cy shadow-[0_0_8px_var(--cy)]" />
          Est. 2026, East West University
        </span>

        <h1 className="about-hero-title sh max-w-[14ch] font-d text-[clamp(2.6rem,8vw,5.6rem)] leading-none font-extrabold tracking-[-0.04em] text-tx">
          Turning Ideas Into Technology. Building Beyond the Classroom.
        </h1>

        <p className="about-hero-fade mt-6 max-w-[60ch] text-[clamp(1rem,1.4vw,1.15rem)] leading-[1.7] text-mut">
          A student-led technology and research community at East West
          University, bringing together curious minds to engineer solutions,
          explore emerging technologies, and turn ambitious ideas into
          real-world innovations.
        </p>

        <div className="about-hero-fade mt-10 flex flex-wrap items-center gap-3 font-mo text-xs text-mut">
          <a
            href="#story"
            className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 transition-colors hover:border-cl hover:text-tx"
          >
            Our story
          </a>
          <a
            href="#values"
            className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 transition-colors hover:border-cl hover:text-tx"
          >
            Core values
          </a>
          <a
            href="#milestones"
            className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 transition-colors hover:border-cl hover:text-tx"
          >
            Milestones
          </a>
          <a
            href="#team"
            className="rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 transition-colors hover:border-cl hover:text-tx"
          >
            Our Team
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#03070c]" />
    </section>
  );
}
