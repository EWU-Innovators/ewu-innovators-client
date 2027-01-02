"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <span>
        © {currentYear} EWU Innovators. Student-run at East West University.
      </span>
    </footer>
  );
}
