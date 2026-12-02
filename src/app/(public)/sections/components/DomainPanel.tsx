import type { DomainItem } from "@/types/home.types";

interface DomainPanelProps {
  domain: DomainItem;
}

export function DomainPanel({ domain }: DomainPanelProps) {
  return (
    <div className="dp">
      <div className="gl">{domain.glyph}</div>
      <h3>
        {domain.titleLines[0]}
        {domain.titleLines[1] ? (
          <>
            <br />
            {domain.titleLines[1]}
          </>
        ) : null}
      </h3>
      <p>{domain.description}</p>
      <div className="tags">
        {domain.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
