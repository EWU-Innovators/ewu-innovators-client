import { SplitText } from "@/components/shared/SplitText";
import { MANIFESTO_TEXT } from "@/data/home.data";

export function ManifestoText() {
  return (
    <SplitText
      as="p"
      id="mf"
      className="mf"
      by="w"
      text={MANIFESTO_TEXT}
    />
  );
}
