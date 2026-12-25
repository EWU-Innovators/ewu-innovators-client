"use client";

import { useQuery } from "@tanstack/react-query";
import { Award, FolderGit2, Users } from "lucide-react";
import { axiosPublic } from "@/hooks/axios/useAxios";
import { achievementService } from "@/services/achievement.service";
import { teamProjectService } from "@/services/team-project.service";

export function StatsGrid() {
  const { data: teamShowcase = [] } = useQuery({
    queryKey: ["public", "team-showcase-count"],
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    queryFn: async () => {
      const res = await axiosPublic.get<{ data?: unknown[] } | unknown[]>(
        "/team-showcase",
      );
      return Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
    },
  });

  const { data: projects = [] } = useQuery({
    queryKey: ["public", "team-projects-count"],
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    queryFn: () => teamProjectService.getPublished(axiosPublic),
  });

  const { data: achievements = [] } = useQuery({
    queryKey: ["public", "achievements-count"],
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    queryFn: () => achievementService.getPublished(axiosPublic),
  });

  const stats = [
    { value: teamShowcase.length, label: "Team Members", icon: Users },
    {
      value: projects.length,
      label: "	Projects & Prototypes",
      icon: FolderGit2,
    },
    { value: achievements.length, label: "Awards & Recognitions", icon: Award },
  ];

  return (
    <div className="stats">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="stat">
            <div className="flex items-baseline gap-3">
              <strong>{stat.value}</strong>
              <Icon size={24} className="text-cy opacity-85" />
            </div>
            <span>{stat.label}</span>
          </div>
        );
      })}
    </div>
  );
}
