export interface GameItem {
  id: string;
  title: string;
  description: string;
  note: string;
  coverImage: string;
  href: string;
}

export const GAMES: GameItem[] = [
  {
    id: "himrekha",
    title: "Himrekha",
    description:
      "Race down four great mountains on skis, a snowboard, a bike, a sled or a snowmobile.",
    note: "Free to play on phone and computer",
    coverImage: "/games/himrekha/himrekha-cover.jpg",
    href: "/games/himrekha/index.html",
  },
];
