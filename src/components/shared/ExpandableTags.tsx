"use client";

interface ExpandableTagsProps {
  tags?: string[] | null;
}

export function ExpandableTags({ tags }: ExpandableTagsProps) {
  if (!tags || tags.length === 0) return null;

  const visibleTags = tags.slice(0, 4);
  const remaining = tags.length - 4;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5">
      {visibleTags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-cy/25 bg-cy/10 px-2 py-0.5 font-mo text-[10px] text-cy"
        >
          {tag}
        </span>
      ))}
      {remaining > 0 ? (
        <span className="rounded-md border border-cy/35 bg-cy/15 px-2 py-0.5 font-mo text-[10px] font-semibold text-cy">
          +{remaining}
        </span>
      ) : null}
    </div>
  );
}
