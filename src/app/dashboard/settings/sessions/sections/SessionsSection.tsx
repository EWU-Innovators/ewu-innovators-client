"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Laptop, LogOut, MapPin, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { authClient, useSession } from "@/lib/auth-client";
import { getErrorMessage } from "@/utils/getErrorMessage";

interface SessionRecord {
  id: string;
  token: string;
  createdAt: string | Date;
  expiresAt: string | Date;
  ipAddress?: string | null;
  userAgent?: string | null;
}

function SessionLocation({
  ip,
  isCurrent,
}: {
  ip?: string | null;
  isCurrent: boolean;
}) {
  const isLocal =
    !ip || ip === "::1" || ip === "127.0.0.1" || ip.startsWith("192.168.");
  const shouldFetch = !isLocal || isCurrent;

  const { data: location } = useQuery({
    queryKey: ["geoip", isLocal ? "self" : ip],
    enabled: shouldFetch,
    staleTime: 30 * 60 * 1000,
    queryFn: async () => {
      const url = isLocal ? "https://ipwho.is/" : `https://ipwho.is/${ip}`;
      const res = await axios.get<{
        success?: boolean;
        city?: string;
        country?: string;
      }>(url);
      if (!res.data?.success) return null;
      const parts = [res.data.city, res.data.country].filter(Boolean);
      return parts.length > 0 ? parts.join(", ") : null;
    },
  });

  return (
    <span className="inline-flex items-center gap-1.5 font-mo text-cy">
      <MapPin size={12} className="shrink-0 opacity-80" />
      <span>{location ?? "—"}</span>
    </span>
  );
}

export function SessionsSection() {
  const queryClient = useQueryClient();
  const { data: currentSession } = useSession();

  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["auth", "list-sessions"],
    queryFn: async () => {
      const res = await authClient.listSessions();
      const formatDeviceName = (ua?: string | null) => {
    if (!ua) return "Unknown Device";

    let browser = "Browser";
    if (ua.includes("Edg/")) browser = "Edge";
    else if (ua.includes("OPR/") || ua.includes("Opera")) browser = "Opera";
    else if (ua.includes("Brave")) browser = "Brave";
    else if (ua.includes("Firefox/")) browser = "Firefox";
    else if (ua.includes("Chrome/")) browser = "Chrome";
    else if (ua.includes("Safari/")) browser = "Safari";

    let os = "Unknown OS";
    if (ua.includes("Windows")) os = "Windows";
    else if (ua.includes("Mac OS X")) os = "macOS";
    else if (ua.includes("Android")) os = "Android";
    else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
    else if (ua.includes("Linux")) os = "Linux";

    return `${browser} · ${os}`;
  };

  return (res.data ?? []) as SessionRecord[];
    },
  });

  const revokeOneMutation = useMutation({
    mutationFn: async (token: string) => {
      await authClient.revokeSession({ token });
    },
    onSuccess: () => {
      toast.success("Session revoked");
      queryClient.invalidateQueries({ queryKey: ["auth", "list-sessions"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to revoke session"));
    },
  });

  const revokeOthersMutation = useMutation({
    mutationFn: async () => {
      await authClient.revokeOtherSessions();
    },
    onSuccess: () => {
      toast.success("Signed out from all other devices");
      queryClient.invalidateQueries({ queryKey: ["auth", "list-sessions"] });
    },
    onError: (err) => {
      toast.error(getErrorMessage(err, "Failed to revoke other sessions"));
    },
  });

  const formatDate = (value?: string | Date | null) => {
    if (!value) return "—";
    return new Date(value).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDeviceName = (ua?: string | null) => {
    if (!ua) return "Unknown Device";

    let browser = "Browser";
    if (ua.includes("Edg/")) browser = "Edge";
    else if (ua.includes("OPR/") || ua.includes("Opera")) browser = "Opera";
    else if (ua.includes("Brave")) browser = "Brave";
    else if (ua.includes("Firefox/")) browser = "Firefox";
    else if (ua.includes("Chrome/")) browser = "Chrome";
    else if (ua.includes("Safari/")) browser = "Safari";

    let os = "Unknown OS";
    if (ua.includes("Windows")) os = "Windows";
    else if (ua.includes("Mac OS X")) os = "macOS";
    else if (ua.includes("Android")) os = "Android";
    else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
    else if (ua.includes("Linux")) os = "Linux";

    return `${browser} · ${os}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mo text-xs text-mut">
          {isLoading
            ? "Loading active sessions..."
            : `${sessions.length} active ${sessions.length === 1 ? "session" : "sessions"}`}
        </p>

        {sessions.length > 1 ? (
          <button
            type="button"
            onClick={() => revokeOthersMutation.mutate()}
            disabled={revokeOthersMutation.isPending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-2 font-mo text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-50"
          >
            <LogOut size={13} />
            <span>Sign Out Other Devices</span>
          </button>
        ) : null}
      </div>

      {isLoading ? (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 font-mo text-[11px] uppercase tracking-wider text-mut">
                  <th className="px-5 py-3.5">Device / Browser</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Started</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {[1, 2, 3].map((i) => (
                  <tr key={i}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 shrink-0 animate-pulse rounded-xl bg-white/10" />
                        <div className="h-3.5 w-36 animate-pulse rounded bg-white/10" />
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-3.5 w-28 animate-pulse rounded bg-white/5" />
                    </td>
                    <td className="px-5 py-4">
                      <div className="h-3.5 w-28 animate-pulse rounded bg-white/5" />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="ml-auto h-7 w-16 animate-pulse rounded-xl bg-white/10" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : sessions.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-[#06101a]/70 px-6 py-16 text-center">
          <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-cy">
            <ShieldAlert size={22} />
          </div>
          <h3 className="font-d text-lg font-bold text-tx">
            No active sessions found
          </h3>
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#081320] to-[#050d16]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 bg-white/5 font-mo text-[11px] uppercase tracking-wider text-mut">
                  <th className="px-5 py-3.5">Device / Browser</th>
                  <th className="px-5 py-3.5">Location</th>
                  <th className="px-5 py-3.5">Started</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {[...sessions]
                  .sort((a, b) => {
                    const aCurrent = a.id === currentSession?.session?.id ? 1 : 0;
                    const bCurrent = b.id === currentSession?.session?.id ? 1 : 0;
                    return bCurrent - aCurrent;
                  })
                  .map((item) => {
                  const isCurrent = item.id === currentSession?.session?.id;

                  const formatDeviceName = (ua?: string | null) => {
    if (!ua) return "Unknown Device";

    let browser = "Browser";
    if (ua.includes("Edg/")) browser = "Edge";
    else if (ua.includes("OPR/") || ua.includes("Opera")) browser = "Opera";
    else if (ua.includes("Brave")) browser = "Brave";
    else if (ua.includes("Firefox/")) browser = "Firefox";
    else if (ua.includes("Chrome/")) browser = "Chrome";
    else if (ua.includes("Safari/")) browser = "Safari";

    let os = "Unknown OS";
    if (ua.includes("Windows")) os = "Windows";
    else if (ua.includes("Mac OS X")) os = "macOS";
    else if (ua.includes("Android")) os = "Android";
    else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
    else if (ua.includes("Linux")) os = "Linux";

    return `${browser} · ${os}`;
  };

  return (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cy/30 bg-cy/10 text-cy">
                            <Laptop size={16} />
                          </span>
                          <div className="min-w-0 max-w-xs">
                            <div className="flex items-center gap-2">
                              <span className="truncate font-mo text-xs text-tx">
                                {formatDeviceName(item.userAgent)}
                              </span>
                              {isCurrent ? (
                                <span className="shrink-0 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mo text-[10px] text-emerald-400">
                                  Current
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <SessionLocation
                          ip={item.ipAddress}
                          isCurrent={isCurrent}
                        />
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-mo text-mut">
                        {formatDate(item.createdAt)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        {!isCurrent ? (
                          <button
                            type="button"
                            onClick={() => revokeOneMutation.mutate(item.token)}
                            disabled={revokeOneMutation.isPending}
                            className="cursor-pointer rounded-xl border border-red-500/35 bg-red-500/10 px-3 py-1.5 font-mo text-[11px] font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:opacity-50"
                          >
                            Log Out
                          </button>
                        ) : (
                          <span className="font-mo text-[11px] text-mut">
                            Active
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
