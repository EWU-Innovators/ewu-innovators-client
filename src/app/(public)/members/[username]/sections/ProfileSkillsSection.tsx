interface ProfileSkillsSectionProps {
  skills: string[];
}

export function ProfileSkillsSection({ skills }: ProfileSkillsSectionProps) {
  return (
    <div className="px-[var(--pad)]">
      <div className="mx-auto max-w-5xl rounded-2xl border border-white/10 bg-[#06101a]/75 p-5 sm:px-7">
        <div className="mb-3.5 flex items-center gap-3">
          <span className="h-5 w-1 rounded-full bg-cy shadow-[0_0_10px_rgba(var(--cy-rgb),0.8)]" />
          <h2 className="font-d text-base font-bold tracking-tight text-tx">
            Skills &amp; Tech
          </h2>
        </div>

        {skills.length === 0 ? (
          <p className="font-mo text-xs text-mut">No skills found.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cl bg-[rgba(var(--cy-rgb),0.1)] px-3 py-1.5 font-mo text-xs text-tx transition-colors duration-200 hover:border-cy hover:bg-[rgba(var(--cy-rgb),0.18)] hover:text-cy"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
