import z from "zod";

export const updateProfileSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, { error: "Full name must be at least 3 characters long" }),
    username: z
      .string()
      .trim()
      .min(3, { error: "Username must be at least 3 characters long" }),
    image: z.url({ error: "Give a valid image url" }),
    studentId: z.string().length(13, {
      error: "Invalid Student ID format. Example: 2026-2-60-211",
    }),
    designation: z.string().trim(),
    bio: z
      .string()
      .trim()
      .max(300, { error: "Bio must not exceed 300 characters" }),
    socialLinks: z.json(),
    isPublic: z.boolean().default(true),
  })
  .partial();

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
