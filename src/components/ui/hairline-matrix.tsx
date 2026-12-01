import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HairlineMatrixProps {
  children: ReactNode;
  className?: string;
  columns?: 2 | 3 | 4;
}

const columnClasses: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export function HairlineMatrix({
  children,
  className,
  columns = 3,
}: HairlineMatrixProps) {
  return (
    <div
      className={cn(
        "grid gap-[1px] rounded-none border border-[#222226] bg-[#222226]",
        columnClasses[columns],
        className
      )}
    >
      {children}
    </div>
  );
}

interface HairlineMatrixCellProps {
  children: ReactNode;
  className?: string;
  surface?: "primary" | "surface";
}

export function HairlineMatrixCell({
  children,
  className,
  surface = "surface",
}: HairlineMatrixCellProps) {
  return (
    <div
      className={cn(
        "group/cell relative rounded-none p-6 transition-colors duration-150 hover:bg-[#18181C]",
        surface === "primary" ? "bg-[#09090B]" : "bg-[#111114]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-transparent transition-colors duration-150 group-hover/cell:bg-[#E5B84B]"
      />
      {children}
    </div>
  );
}
