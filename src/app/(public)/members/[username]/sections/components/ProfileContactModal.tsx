"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, ExternalLink, Hash, Info, Mail, X } from "lucide-react";
import type { PublicProfile } from "@/types/profile.types";

interface ProfileContactModalProps {
  profile: PublicProfile;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function ProfileContactModal({ profile }: ProfileContactModalProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const socialEntries = Object.entries(profile.socialLinks ?? {}).filter(
    (entry): entry is [string, string] => Boolean(entry[1]),
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-cl bg-[rgba(var(--cy-rgb),0.12)] px-4 py-1.5 font-mo text-xs font-medium text-cy transition-colors duration-200 hover:bg-[rgba(var(--cy-rgb),0.22)] cursor-pointer"
      >
        <Info size={13} aria-hidden="true" />
        Contact Info
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${profile.fullName} contact info`}
          className="fixed inset-0 z-100 grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/12 bg-[#06101a] p-6 shadow-[0_30px_90px_-30px_rgba(var(--cy-rgb),0.45)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="font-d text-xl font-bold text-tx">
                  Contact Info
                </h2>
                <p className="font-mo text-xs text-mut">@{profile.username}</p>
              </div>
              <button
                type="button"
                aria-label="Close contact info"
                onClick={() => setOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-mut transition-colors hover:border-cl hover:text-tx cursor-pointer"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-5 space-y-4 font-mo text-xs">
              <div className="flex items-start gap-3">
                <Mail
                  size={15}
                  className="mt-0.5 shrink-0 text-cy"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-mut">Email</dt>
                  <dd className="mt-0.5 break-all text-tx">
                    {profile.user.email}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Hash
                  size={15}
                  className="mt-0.5 shrink-0 text-cy"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-mut">Student ID</dt>
                  <dd className="mt-0.5 text-tx">
                    {profile.studentId ?? "Not provided"}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar
                  size={15}
                  className="mt-0.5 shrink-0 text-cy"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-mut">Joined</dt>
                  <dd className="mt-0.5 text-tx">
                    {formatDate(profile.createdAt)}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  size={15}
                  className="mt-0.5 shrink-0 text-cy"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-mut">Last updated</dt>
                  <dd className="mt-0.5 text-tx">
                    {formatDate(profile.updatedAt)}
                  </dd>
                </div>
              </div>
            </dl>

            {socialEntries.length > 0 ? (
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="mb-2.5 font-mo text-xs text-mut">
                  Social Links
                </div>
                <div className="flex flex-wrap gap-2">
                  {socialEntries.map(([platform, url]) => (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mo text-xs font-medium text-tx transition-colors duration-200 hover:border-cy hover:text-cy"
                    >
                      <span>{platform}</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
