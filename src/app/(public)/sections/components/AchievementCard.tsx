import Image from "next/image";
import type { AchievementItem } from "@/types/home.types";

interface AchievementCardProps {
  item: AchievementItem;
  featured?: boolean;
}

export function AchievementCard({
  item,
  featured = false,
}: AchievementCardProps) {
  return (
    <article className="ach-card">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes={
          featured
            ? "(max-width: 900px) 100vw, 90vw"
            : "(max-width: 900px) 100vw, 45vw"
        }
        className="ach-card-img"
      />
      <div className="ach-card-scrim" aria-hidden="true" />
      <div className="ach-card-badges">
        <span className="ach-card-year">{item.year}</span>
        <span className="ach-card-track">{item.track}</span>
      </div>
      <div className="ach-card-overlay">
        <h4>{item.title}</h4>
        <p>{item.description}</p>
      </div>
    </article>
  );
}
