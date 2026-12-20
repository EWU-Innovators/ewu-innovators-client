import type { CSSProperties } from "react";

export type CssVars = CSSProperties & Record<`--${string}`, string>;

export interface NavLinkItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface StatItem {
  value: number;
  label: string;
}

export interface DomainItem {
  glyph: string;
  titleLines: [string, string?];
  description: string;
  tags: string[];
}

export interface TerminalLine {
  text: string;
  variant: "cmd" | "out" | "ok";
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  x: string;
  y: string;
}

export interface AchievementItem {
  year: string;
  title: string;
  description: string;
  track: string;
  image: string;
  imageAlt: string;
}

export interface TeamShowcaseMember {
  id: string;
  image: string;
  displayOrder: number;
  profile: {
    fullName: string;
    username: string;
    designation: string;
    socialLinks?: {
      github?: string;
      linkedin?: string;
    } | null;
  };
}

export interface PostItem {
  glyph: string;
  category: string;
  date: string;
  author: string;
  title: string;
  excerpt: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type StackTrackId = "web" | "mobile" | "cyber" | "robotics";

export interface StackTrackItem {
  id: StackTrackId;
  label: string;
  summary: string;
  tools: string[];
}

export type SocialBrand = "whatsapp" | "facebook" | "gmail" | "linkedin";

export interface FloatingContactItem {
  id: SocialBrand;
  label: string;
  href: string;
}
