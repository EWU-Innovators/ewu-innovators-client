import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BlueprintGridProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  showCrosshairs?: boolean;
  crosshairTone?: "muted" | "gold";
  borderTop?: boolean;
  borderBottom?: boolean;
}

function Crosshair({
  position,
  tone,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  tone: "muted" | "gold";
}) {
  const posClasses = {
    "top-left": "-top-[4.5px] -left-[4.5px]",
    "top-right": "-top-[4.5px] -right-[4.5px]",
    "bottom-left": "-bottom-[4.5px] -left-[4.5px]",
    "bottom-right": "-bottom-[4.5px] -right-[4.5px]",
  }[position];

  const colorClass = tone === "gold" ? "bg-[#E5B84B]" : "bg-[#52525B]";

  return (
    <span
      aria-hidden="true"
      className={cn("pointer-events-none absolute z-10 size-2", posClasses)}
    >
      <span
        className={cn(
          "absolute top-1/2 left-0 h-[1px] w-full -translate-y-1/2",
          colorClass
        )}
      />
      <span
        className={cn(
          "absolute top-0 left-1/2 h-full w-[1px] -translate-x-1/2",
          colorClass
        )}
      />
    </span>
  );
}

export function BlueprintGrid({
  children,
  className,
  innerClassName,
  showCrosshairs = true,
  crosshairTone = "muted",
  borderTop = false,
  borderBottom = true,
}: BlueprintGridProps) {
  return (
    <section
      className={cn(
        "w-full bg-[#09090B]",
        borderTop && "border-t border-[#222226]",
        borderBottom && "border-b border-[#222226]",
        className
      )}
    >
      <div
        className={cn(
          "relative mx-auto max-w-7xl border-x border-[#222226]",
          innerClassName
        )}
      >
        {showCrosshairs && (
          <>
            <Crosshair position="top-left" tone={crosshairTone} />
            <Crosshair position="top-right" tone={crosshairTone} />
            <Crosshair position="bottom-left" tone={crosshairTone} />
            <Crosshair position="bottom-right" tone={crosshairTone} />
          </>
        )}
        {children}
      </div>
    </section>
  );
}
