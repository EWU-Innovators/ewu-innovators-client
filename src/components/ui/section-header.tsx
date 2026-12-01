import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  titlePrefix?: string;
  titleHighlight: string;
  titleSuffix?: string;
  highlightStyle?: "box" | "underline";
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  titlePrefix,
  titleHighlight,
  titleSuffix,
  highlightStyle = "box",
  description,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="space-y-3">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#E5B84B]">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 bg-[#E5B84B]"
          />
          {eyebrow}
        </p>

        <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] text-[#FAFAFA] sm:text-4xl">
          {titlePrefix ? `${titlePrefix} ` : null}
          {highlightStyle === "box" ? (
            <span className="inline-block border border-[#E5B84B]/40 bg-[#E5B84B]/12 px-2 py-0.5 text-[#E5B84B]">
              {titleHighlight}
            </span>
          ) : (
            <span className="border-b-2 border-[#E5B84B] pb-0.5 text-[#E5B84B]">
              {titleHighlight}
            </span>
          )}
          {titleSuffix ? ` ${titleSuffix}` : null}
        </h2>

        {description ? (
          <p className="max-w-2xl text-[15px] leading-[1.65] text-[#A1A1AA]">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
