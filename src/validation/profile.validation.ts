import z from "zod";

const optionalUrlSchema = z
  .union([z.literal(""), z.url({ error: "Give a valid URL" })])
  .optional();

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
    image: optionalUrlSchema,
    coverImage: optionalUrlSchema,
    studentId: z
      .union([
        z.literal(""),
        z.string().length(13, {
          error: "Invalid Student ID format. Example: 2026-2-60-211",
        }),
      ])
      .optional(),
    bio: z
      .string()
      .trim()
      .max(300, { error: "Bio must not exceed 300 characters" })
      .optional(),
    skills: z.array(z.string().trim().min(1)).optional(),
    socialLinks: z
      .object({
        github: optionalUrlSchema,
        linkedin: optionalUrlSchema,
        portfolio: optionalUrlSchema,
      })
      .optional(),
  })
  .partial();

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
