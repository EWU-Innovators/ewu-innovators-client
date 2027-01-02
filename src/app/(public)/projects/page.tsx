import { SectionTitle } from "@/components/shared/SectionTitle";
import { PublicProjectsSection } from "@/app/(public)/projects/sections/PublicProjectsSection";

export default function ProjectsPage() {
  return (
    <section className="min-h-screen bg-[radial-gradient(rgba(var(--cy-rgb),0.12)_1px,transparent_1px)] bg-size-[24px_24px] px-[var(--pad)] pt-28 pb-20">
      <SectionTitle
        title="Projects."
        subtitle="Real-world software, hardware, and AI projects built by EWU Innovators."
      />
      <PublicProjectsSection />
    </section>
  );
}
