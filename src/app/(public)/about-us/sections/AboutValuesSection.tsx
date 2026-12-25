import { BookOpen, Compass, Shield, Users } from "lucide-react";

const VALUES = [
  {
    icon: Compass,
    title: "Build to Learn",
    description:
      "We believe the best learning happens through building. Every concept should lead to experimentation, every experiment to a working solution, and every project to a deeper understanding.",
  },
  {
    icon: BookOpen,
    title: "Innovation Without Barriers",
    description:
      "Great ideas are not limited by academic background or prior experience. We welcome students from every discipline who are curious, committed, and eager to explore technology.",
  },
  {
    icon: Shield,
    title: "Compete to Grow",
    description:
      "We embrace challenges as opportunities to improve. Competitions push us to test our abilities, refine our work, collaborate under pressure, and measure our progress against meaningful standards.",
  },
  {
    icon: Users,
    title: "Student-Led, Community-Driven",
    description:
      "We believe in student ownership and shared responsibility. Our members shape the team's direction, lead initiatives, make decisions, and build a community where everyone contributes to collective progress.",
  },
];

export function AboutValuesSection() {
  return (
    <section
      id="values"
      className="px-[var(--pad)] py-[clamp(70px,10vw,120px)]"
    >
      <div className="mx-auto max-w-6xl">
        <span className="mb-3 inline-flex items-center gap-2.5 font-mo text-xs text-mut">
          <span className="h-1.5 w-1.5 rounded-full bg-cy shadow-[0_0_8px_var(--cy)]" />
          Our Principles
        </span>
                <h2 className="sh">Four Principles. One Standard of Excellence.</h2>

        <div className="about-vgrid mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="about-vcard rounded-[20px] border border-white/10 bg-[#06101a] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cl"
              >
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-[11px] bg-cy/10 text-cy">
                  <Icon size={20} />
                </div>
                <h4 className="font-d text-[1.05rem] font-bold tracking-[-0.01em] text-tx">
                  {val.title}
                </h4>
                <p className="mt-2 text-sm leading-[1.6] text-mut">
                  {val.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
