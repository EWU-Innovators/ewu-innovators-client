import { SectionTitle } from "@/components/shared/SectionTitle";
export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
}

interface AboutMilestonesSectionProps {
  milestones: MilestoneItem[];
}

export function AboutMilestonesSection({
  milestones,
}: AboutMilestonesSectionProps) {
  return (
    <section
      id="milestones"
      className="px-[var(--pad)] py-[clamp(70px,10vw,120px)]"
    >
      <div className="mx-auto max-w-6xl">
        <span className="mb-3 inline-flex items-center gap-2.5 font-mo text-xs text-mut">
          <span className="h-1.5 w-1.5 rounded-full bg-cy shadow-[0_0_8px_var(--cy)]" />
          How we got here
        </span>
        <SectionTitle title="A short history." highlight="history" />

        <div className="about-tl relative mt-12 pl-11">
          <div className="absolute top-0 bottom-0 left-[6px] w-px bg-white/10" />
          <div className="about-tl-fill absolute top-0 bottom-0 left-[6px] w-px origin-top bg-cy shadow-[0_0_12px_var(--cy)]" />

          {milestones.map((item, index) => (
            <div
              key={`${item.year}-${index}`}
              className="relative pb-12 last:pb-0"
            >
              <span className="absolute top-1 -left-11 h-[13px] w-[13px] rounded-full border border-cy bg-[#03070c] shadow-[0_0_14px_rgba(var(--cy-rgb),0.5)]" />
              <b className="block font-d text-2xl font-extrabold tracking-[-0.02em] text-cy">
                {item.year}
              </b>
              <h4 className="mt-2 mb-1.5 font-d text-lg font-bold text-tx">
                {item.title}
              </h4>
              <p className="max-w-[50ch] text-sm leading-[1.6] text-mut sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
