import { Fragment } from "react";

interface SplitTextProps {
  text: string;
  by: "w" | "c";
  as?: "h1" | "h2" | "p" | "span";
  id?: string;
  className?: string;
}

export function SplitText({
  text,
  by,
  as: Tag = "span",
  id,
  className,
}: SplitTextProps) {
  const trimmed = text.trim();

  if (by === "w") {
    const words = trimmed.split(" ");
    return (
      <Tag id={id} className={className} aria-label={trimmed}>
        {words.map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            <span className="sw" aria-hidden="true">
              {word}
            </span>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </Tag>
    );
  }

  const chars = Array.from(trimmed);
  return (
    <Tag id={id} className={className} aria-label={trimmed}>
      {chars.map((char, index) => (
        <span key={`${char}-${index}`} className="sc" aria-hidden="true">
          {char}
        </span>
      ))}
    </Tag>
  );
}
