"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useSyncExternalStore } from "react";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "glass";
export type ButtonSize = "md" | "sm";

const subscribeReducedMotion = (callback: () => void) => {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getServerReducedMotionSnapshot = () => false;

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 420,
  damping: 18,
  mass: 0.75,
} as const;

const MotionLink = motion.create(Link);

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  href,
  type = "button",
  disabled = false,
  ariaLabel,
  onClick,
}: SharedButtonProps) {
  const { scrollTo } = useLenisScroll();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const classes = cn(
    "btn",
    variant === "primary" ? "m" : "g",
    size === "sm" && "btn-sm",
    className,
  );

  const motionProps = reducedMotion
    ? {}
    : {
        whileHover: { scale: 1.045, y: -2 },
        whileTap: { scale: 0.96, y: 1 },
        transition: SPRING_TRANSITION,
      };

  const content = (
    <>
      <span>{children}</span>
      {withArrow ? (
        <ArrowUpRight
          className="btn-arrow"
          size={17}
          strokeWidth={2.2}
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    const isHash = href.startsWith("#");
    const isExternal =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:");

    if (isHash || isExternal) {
      return (
        <motion.a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          target={isExternal && !href.startsWith("mailto:") ? "_blank" : undefined}
          rel={
            isExternal && !href.startsWith("mailto:")
              ? "noopener noreferrer"
              : undefined
          }
          onClick={(event) => {
            if (isHash) {
              event.preventDefault();
              scrollTo(href);
            }
            onClick?.();
          }}
          {...motionProps}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <MotionLink
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={() => onClick?.()}
        {...motionProps}
      >
        {content}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      onClick={() => onClick?.()}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
