import type { TerminalLine } from "@/types/home.types";

interface SecurityTerminalProps {
  lines: TerminalLine[];
}

export function SecurityTerminal({ lines }: SecurityTerminalProps) {
  return (
    <div className="term" id="term">
      <div className="tbar">
        <i />
        <i />
        <i />
      </div>
      <div className="tb" id="tb">
        {lines.map((line, index) => (
          <div key={`${line.variant}-${index}`} className={line.variant}>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}
