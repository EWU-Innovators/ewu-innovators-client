import { SPRINT_BAR_HEIGHTS } from "@/data/home.data";
import type { CssVars } from "@/types/home.types";

export function LabFloatingCards() {
  return (
    <>
      <div className="fc f1" data-px=".9">
        <pre>{`const app = ship({
  team: "ewu",
  tracks: 4
});`}</pre>
      </div>

      <div className="fc f2" data-px=".5">
        sprint velocity
        <div className="bars">
          {SPRINT_BAR_HEIGHTS.map((height, index) => (
            <span
              key={`${height}-${index}`}
              className="bar"
              style={{ "--h": height } as CssVars}
            />
          ))}
        </div>
      </div>

      <div className="fc f3" data-px="1.2">
        <i className="dot" />
        access granted
        <br />
        lab.secure = true
      </div>

      <div className="fc f4" data-px=".7">
        <i className="dot" />
        sensor.ok
        <br />
        distance: 42 cm
      </div>
    </>
  );
}
