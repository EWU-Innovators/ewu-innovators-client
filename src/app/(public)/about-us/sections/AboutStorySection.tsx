import { SectionTitle } from "@/components/shared/SectionTitle";
export function AboutStorySection() {
  return (
    <section id="story" className="px-[var(--pad)] py-[clamp(70px,10vw,120px)]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[4fr_6fr] lg:gap-20">
        <div>
          <span className="mb-3 inline-flex items-center gap-2.5 font-mo text-xs text-mut">
          <span className="h-1.5 w-1.5 rounded-full bg-cy shadow-[0_0_8px_var(--cy)]" />
          Our story
        </span>
          <SectionTitle title="Where Innovation Found Its Beginning." highlight="Innovation" />
        </div>
        <div className="space-y-5 text-base leading-[1.8] text-mut">
          <p>
            <strong className="font-semibold text-tx">EWU Innovators</strong>{" "}
            was founded in{" "}
            <strong className="font-semibold text-tx">July 2026</strong> by{" "}
            <strong className="font-semibold text-tx">Maloy Roy Orko</strong>{" "}
            and{" "}
            <strong className="font-semibold text-tx">Wahidur Rahman</strong>,
            with three founding members:{" "}
            <strong className="font-semibold text-tx">Maloy Roy Orko</strong>,{" "}
            <strong className="font-semibold text-tx">Wahidur Rahman</strong>{" "}
            and <strong className="font-semibold text-tx">Intisar Muhib</strong>
            . Their shared vision was to build a student-led community driven by
            technology, research and practical innovation.
          </p>
          <p>
            One of their earliest milestones came on{" "}
            <strong className="font-semibold text-tx">July 18, 2026</strong>,
            when the team, having cleared the preliminary round of{" "}
            <strong className="font-semibold text-tx">
              SMUCT CSE Fest V3.0
            </strong>
            , participated in the{" "}
            <strong className="font-semibold text-tx">Final Round</strong> of
            the{" "}
            <strong className="font-semibold text-tx">
              Software Project Showcase
            </strong>{" "}
            with <strong className="font-semibold text-tx">UCPS v1.0</strong>.
          </p>
          <p>
            In <strong className="font-semibold text-tx">August 2026</strong>,{" "}
            <strong className="font-semibold text-tx">UCPS v2.0</strong> earned{" "}
            <strong className="font-semibold text-cy">Runner-Up</strong> in the{" "}
            <strong className="font-semibold text-tx">
              Research in Science and Technology
            </strong>{" "}
            category at the{" "}
            <strong className="font-semibold text-tx">
              5th National Research Project Contest
            </strong>
            , organized by the{" "}
            <strong className="font-semibold text-tx">
              BUP Research Society (BUPRS)
            </strong>
            . These early milestones laid the foundation for a community
            committed to building, researching and innovating beyond the
            classroom.
          </p>
        </div>
      </div>
    </section>
  );
}
