import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function TeamCtaSection() {
  return (
    <div className="mt-20 rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16] p-8 text-center sm:p-10">
      <p className="font-mo text-xs font-semibold tracking-widest text-cy uppercase">
        Collaborate With Us
      </p>
      <h2 className="mt-2 font-d text-2xl font-bold text-tx sm:text-3xl">
        Interested in joining or partnering?
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-mut">
        Reach out to our team for project collaborations, workshops, or
        membership inquiries.
      </p>
      <Link
        href="/#contact"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cy px-5 py-2.5 font-mo text-xs font-semibold text-[#040a12] transition-opacity hover:opacity-90"
      >
        <span>Get in Touch</span>
        <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}
