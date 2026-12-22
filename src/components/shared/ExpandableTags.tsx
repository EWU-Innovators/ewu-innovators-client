"use client";

interface ExpandableTagsProps {
  tags?: string[] | null;
}

export function ExpandableTags({ tags }: ExpandableTagsProps) {
  if (!tags || tags.length === 0) return null;

  return (
    <div className="mt-3 flex flex-nowrap items-center gap-1.5 overflow-hidden">
      {tags.map((tag) => (
        <span
          key={tag}
          className="shrink-0 rounded-md border border-cy/25 bg-cy/10 px-2 py-0.5 font-mo text-[10px] text-cy"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
