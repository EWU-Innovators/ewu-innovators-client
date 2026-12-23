import Image from "next/image";
import Link from "next/link";
import type { AchievementItem } from "@/types/home.types";

interface AchievementCardProps {
  item: AchievementItem;
  featured?: boolean;
  href?: string;
  className?: string;
}

export function AchievementCard({
  item,
  featured = false,
  href,
  className,
}: AchievementCardProps) {
  const content = (
    <>
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        unoptimized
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
        <span className="ach-card-track !border-cy/40 !bg-[#06101a]">
          {item.track}
        </span>
      </div>
      <div className="ach-card-overlay">
        <h4 className="!text-[0.95rem] sm:!text-[1.15rem]">{item.title}</h4>
        <p className="line-clamp-2 !text-xs sm:!text-sm">{item.description}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`ach-card block ${className ?? ""}`}>
        {content}
      </Link>
    );
  }

  return <article className={`ach-card ${className ?? ""}`}>{content}</article>;
}
