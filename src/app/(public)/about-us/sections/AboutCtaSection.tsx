import Link from "next/link";
import { ArrowUpRight, FolderGit2, FileText, Trophy } from "lucide-react";

const QUICK_LINKS = [
  {
    href: "/projects",
    label: "Explore Projects",
    sub: "See what our squads shipped",
    icon: FolderGit2,
  },
  {
    href: "/achievements",
    label: "Achievements",
    sub: "Contests, finals & awards",
    icon: Trophy,
  },
  {
    href: "/blogs",
    label: "Read Blogs",
    sub: "Technical write-ups & notes",
    icon: FileText,
  },
];

export function AboutCtaSection() {
  return (
    <section className="px-[var(--pad)] py-[clamp(70px,10vw,120px)]">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-cy/20 bg-[#06101a] p-8 sm:p-12">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(var(--cy-rgb),0.16),transparent_65%)] blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <span className="mb-3 inline-flex items-center gap-2.5 font-mo text-xs text-mut">
          <span className="h-1.5 w-1.5 rounded-full bg-cy shadow-[0_0_8px_var(--cy)]" />
          Explore more
        </span>
            <h2 className="font-d text-2xl font-bold tracking-tight text-tx sm:text-4xl sm:leading-[1.15]">
              Have an idea or want to{" "}
              <span className="text-cy">build with us</span>?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-mut sm:text-base">
              Dive into our shipped projects, national contest milestones, and
              community write-ups across East West University.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {QUICK_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 transition-all duration-200 hover:border-cl hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-cy/10 text-cy">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="font-d text-sm font-semibold text-tx">
                        {item.label}
                      </div>
                      <div className="text-xs text-mut">{item.sub}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-mut transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cy"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
