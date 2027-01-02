import { Fragment } from "react";
import { cn } from "@/utils/cn";

interface SectionTitleProps {
  title: string;
  highlight?: string;
  subtitle?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

function normalizeWord(word: string): string {
  return word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, "").toLowerCase();
}

function splitPunctuation(word: string): {
  leading: string;
  core: string;
  trailing: string;
} {
  const match = word.match(/^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/);
  if (!match) {
    return { leading: "", core: word, trailing: "" };
  }
  return {
    leading: match[1] ?? "",
    core: match[2] ?? word,
    trailing: match[3] ?? "",
  };
}

/**
 * Shared section heading with split-word reveal structure and a clean
 * single-stroke electric-blue underline highlight on the focal word.
 */
export function SectionTitle({
  title,
  highlight,
  subtitle,
  as: Tag = "h2",
  align = "left",
  className,
  titleClassName,
  subtitleClassName,
}: SectionTitleProps) {
  const trimmed = title.trim();
  const words = trimmed.split(/\s+/);
  const target = highlight ? normalizeWord(highlight) : "";

  return (
    <div
      className={cn(
        "flex flex-col",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Tag
        className={cn(
          "sh font-d text-[clamp(2rem,5.2vw,3.6rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-tx",
          titleClassName,
        )}
        aria-label={trimmed}
      >
        {words.map((word, index) => {
          const isHighlighted =
            target.length > 0 && normalizeWord(word) === target;
          const { leading, core, trailing } = splitPunctuation(word);

          return (
            <Fragment key={`${word}-${index}`}>
              <span className="sw inline-block" aria-hidden="true">
                {isHighlighted ? (
                  <>
                    {leading}
                    <span className="relative inline-block">
                      {core}
                      <svg
                        className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full"
                        viewBox="0 0 200 12"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          className="sh-hl-path"
                          d="M2 8.5C64 3.5 136 3.5 198 8.5"
                          stroke="var(--cy)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    {trailing}
                  </>
                ) : (
                  word
                )}
              </span>
              {index < words.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </Tag>
      {subtitle ? (
        <p
          className={cn(
            "mt-3.5 max-w-[60ch] text-[clamp(0.95rem,1.2vw,1.08rem)] leading-[1.65] text-mut",
            subtitleClassName,
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
