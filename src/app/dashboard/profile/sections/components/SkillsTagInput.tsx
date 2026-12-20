"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { X } from "lucide-react";

interface SkillsTagInputProps {
  skills: string[];
  onChange: (nextSkills: string[]) => void;
  error?: boolean;
}

export function SkillsTagInput({
  skills,
  onChange,
  error = false,
}: SkillsTagInputProps) {
  const [inputValue, setInputValue] = useState("");

  const addSkill = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const exists = skills.some(
      (s) => s.toLowerCase() === trimmed.toLowerCase(),
    );
    if (!exists) {
      onChange([...skills, trimmed]);
    }
    setInputValue("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      addSkill(inputValue);
    } else if (
      event.key === "Backspace" &&
      inputValue.length === 0 &&
      skills.length > 0
    ) {
      onChange(skills.slice(0, -1));
    }
  };

  const removeSkill = (target: string) => {
    onChange(skills.filter((skill) => skill !== target));
  };

  return (
    <div
      className={`rounded-xl border bg-[#040a12] p-2.5 transition-colors ${
        error
          ? "border-red-500"
          : "border-white/10 focus-within:border-cy"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cl bg-[rgba(var(--cy-rgb),0.12)] px-2.5 py-1 font-mo text-xs text-tx"
          >
            <span>{skill}</span>
            <button
              type="button"
              onClick={() => removeSkill(skill)}
              aria-label={`Remove ${skill}`}
              className="grid h-4 w-4 place-items-center rounded-full text-mut transition-colors hover:bg-white/10 hover:text-red-400 cursor-pointer"
            >
              <X size={12} aria-hidden="true" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            skills.length === 0
              ? "Type a skill and press Enter (e.g. Next.js)"
              : "Add another skill..."
          }
          className="min-w-[180px] flex-1 bg-transparent px-1.5 py-1 text-sm text-tx placeholder:text-mut focus:outline-none"
        />
      </div>
    </div>
  );
}
