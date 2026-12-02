import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 EWU Innovators</span>
      <Link className="fm" href="/login" prefetch={false}>
        <svg
          width="11"
          height="11"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="7" width="10" height="7" rx="1.5" />
          <path d="M5 7V5a3 3 0 0 1 6 0v2" />
        </svg>
        Member portal
      </Link>
    </footer>
  );
}
