import { STATS_ITEMS } from "@/data/home.data";

export function StatsGrid() {
  return (
    <div className="stats">
      {STATS_ITEMS.map((stat) => (
        <div key={stat.label} className="stat">
          <strong data-n={stat.value}>{stat.value}</strong>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
