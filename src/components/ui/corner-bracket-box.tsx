import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CornerBracketBoxProps {
  children: ReactNode;
  className?: string;
  corners?: "all" | "diagonal";
  active?: boolean;
}

export function CornerBracketBox({
  children,
  className,
  corners = "all",
  active = false,
}: CornerBracketBoxProps) {
  const bracketColor = active
    ? "border-[#E5B84B]"
    : "border-[#E5B84B]/60 group-hover/bracket:border-[#E5B84B]";

  return (
    <div
      className={cn(
        "group/bracket relative rounded-none border border-[#222226] bg-[#111114] transition-colors duration-150",
        active && "border-[#E5B84B]/40",
        className
      )}
    >
      {/* Top-Left */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -top-[1px] -left-[1px] z-10 h-2.5 w-2.5 border-t-2 border-l-2 transition-colors duration-150",
          bracketColor
        )}
      />

      {/* Top-Right */}
      {corners === "all" && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-[1px] -right-[1px] z-10 h-2.5 w-2.5 border-t-2 border-r-2 transition-colors duration-150",
            bracketColor
          )}
        />
      )}

      {/* Bottom-Left */}
      {corners === "all" && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -bottom-[1px] -left-[1px] z-10 h-2.5 w-2.5 border-b-2 border-l-2 transition-colors duration-150",
            bracketColor
          )}
        />
      )}

      {/* Bottom-Right */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-[1px] -bottom-[1px] z-10 h-2.5 w-2.5 border-r-2 border-b-2 transition-colors duration-150",
          bracketColor
        )}
      />

      {children}
    </div>
  );
}
