"use client";

import { useState } from "react";
import type { FaqItem } from "@/types/home.types";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const isLast = index === items.length - 1;
        return (
          <div
            key={item.question}
            className={isOpen ? "fq open" : "fq"}
            style={
              isLast ? { borderBottom: "1px solid var(--ln)" } : undefined
            }
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleItem(index)}
            >
              <span className="text-[1.3rem] sm:text-[1.5rem] lg:text-[1.65rem]">
                {item.question}
              </span>
              <i className="grid h-6 w-6 shrink-0 origin-center place-items-center leading-none">
                +
              </i>
            </button>
            <div className="fa">
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
