import z from "zod";

const ContentStatus = ["PENDING", "PUBLISHED", "REJECTED"];

export const createPostSchema = z
  .object({
    title: z
      .string({ error: "Post title is required" })
      .trim()
      .min(1, { error: "Post title is required" })
      .max(150, { error: "Title cannot exceed 150 characters" }),
    content: z
      .string({ error: "Post content is required" })
      .trim()
      .min(1, { error: "Post content is required" }),
    coverImage: z.url({ error: "Give a valid image URL" }).optional(),
    status: z
      .enum(ContentStatus, {
        error: "Status can be PENDING or PUBLISHED",
      })
      .optional()
      .default("PENDING"),
  })
  .strict();

export const updatePostSchema = createPostSchema
  .omit({ status: true })
  .partial();

export const createRejectionSchema = z
  .object({
    reasonForRejection: z
      .string({ error: "Rejection reason is required" })
      .min(1, { error: "Rejection reason  is required" })
      .max(200, { error: "Can't exceed 200 characters" }),
  })
  .strict();

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type CreateRejectionInput = z.infer<typeof createRejectionSchema>;
