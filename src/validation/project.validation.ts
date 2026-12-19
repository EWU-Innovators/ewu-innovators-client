import z from "zod";

export const createProjectSchema = z
  .object({
    title: z
      .string({ error: "Project title is required" })
      .trim()
      .min(1, { error: "Project title is required" })
      .max(100, { error: "Title cannot exceed 100 characters" }),
    description: z.string().trim().optional(),
    coverImage: z.url({ error: "Give a valid image URL" }).optional(),
    liveUrl: z.url({ error: "Give a valid live URL" }).optional(),
    githubClientUrl: z
      .url({ error: "Give a valid GitHub client URL" })
      .optional(),
    githubServerUrl: z
      .url({ error: "Give a valid GitHub server URL" })
      .optional(),
    tags: z
      .array(z.string().trim().min(1, { error: "Tag cannot be empty" }))
      .default([]),
    isFeatured: z.boolean().optional().default(false),
  })
  .strict();

export const updateProjectSchema = createProjectSchema
  .omit({
    isFeatured: true,
  })
  .partial();

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
