import z from "zod";

export const createProjectSchema = z
  .object({
    title: z
      .string({ error: "Title is required" })
      .trim()
      .min(1, { error: "Title is required" })
      .max(100, { error: "Title cannot exceed 100 characters" }),
    description: z
      .string({ error: "Description is required" })
      .trim()
      .min(1, { error: "Description is required" }),
    coverImage: z
      .string({ error: "Cover image is required" })
      .trim()
      .min(1, { error: "Cover image is required" })
      .pipe(z.url({ error: "Please upload a valid cover image" })),
    liveUrl: z
      .url({
        error: "Please enter a valid live URL (e.g. https://example.com)",
      })
      .optional(),
    githubClientUrl: z
      .url({ error: "Please enter a valid GitHub client repository URL" })
      .optional(),
    githubServerUrl: z
      .url({ error: "Please enter a valid GitHub server repository URL" })
      .optional(),
    tags: z
      .array(z.string().trim().min(1, { error: "Tag cannot be empty" }))
      .min(1, { error: "At least one tag is required" }),
    isFeatured: z.boolean().optional().default(false),
  })
  .strict();

export const updateProjectSchema = createProjectSchema.omit({
  isFeatured: true,
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
