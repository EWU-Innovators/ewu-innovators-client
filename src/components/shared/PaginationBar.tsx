"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";

interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function PaginationBar({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationBarProps) {
  if (totalPages <= 1) return null;

  const safePage = Math.min(Math.max(1, currentPage), totalPages);

  return (
    <nav
      aria-label="Pagination"
      className={cn("mt-10 flex items-center justify-center gap-2", className)}
    >
      <button
        type="button"
        onClick={() => onPageChange(safePage - 1)}
        disabled={safePage <= 1}
        aria-label="Previous page"
        className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl border border-white/10 bg-[#06101a] px-3 font-mo text-xs text-tx transition-colors hover:border-cy hover:text-cy disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={14} />
        <span>Prev</span>
      </button>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={page === safePage ? "page" : undefined}
            className={cn(
              "grid h-9 w-9 cursor-pointer place-items-center rounded-xl border font-mo text-xs font-medium transition-colors",
              page === safePage
                ? "border-cy/60 bg-cy/15 text-cy"
                : "border-white/10 bg-[#06101a] text-mut hover:border-white/25 hover:text-tx",
            )}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(safePage + 1)}
        disabled={safePage >= totalPages}
        aria-label="Next page"
        className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-xl border border-white/10 bg-[#06101a] px-3 font-mo text-xs text-tx transition-colors hover:border-cy hover:text-cy disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span>Next</span>
        <ChevronRight size={14} />
      </button>
    </nav>
  );
}
