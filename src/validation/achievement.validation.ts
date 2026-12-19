import z from "zod";

const AchievementType = ["ACHIEVEMENT", "PROJECT"];
const ContentStatus = ["PENDING", "PUBLISHED", "REJECTED"];

export const createAchievementSchema = z
  .object({
    type: z
      .enum(AchievementType, {
        error: "Type can be ACHIEVEMENT or PROJECT",
      })
      .default("ACHIEVEMENT"),
    title: z
      .string({ error: "Title is required" })
      .trim()
      .min(1, { error: "Title is required" })
      .max(150, { error: "Title cannot exceed 150 characters" }),
    description: z.string().trim().optional(),
    eventName: z
      .string()
      .trim()
      .max(150, { error: "Event name cannot exceed 150 characters" })
      .optional(),
    date: z.coerce.date({ error: "Provide a valid date" }).optional(),
    coverImage: z.url({ error: "Give a valid image URL" }).optional(),
    participantIds: z
      .array(z.uuid({ error: "Each participant ID must be a valid UUID" }))
      .nonempty({ error: "Provide at least one participant's ID" }),
    teamId: z.uuid({ error: "Give a valid team ID" }).optional(),
    status: z
      .enum(ContentStatus, {
        error: "Status can be PENDING, PUBLISHED or REJECTED",
      })
      .default("PENDING"),
  })
  .strict();

export const updateAchievementSchema = createAchievementSchema
  .omit({
    status: true,
    type: true,
  })
  .extend({
    type: z.enum(AchievementType, {
      error: "Type can be ACHIEVEMENT or PROJECT",
    }),
  })
  .partial();

export const rejectAchievementSchema = z
  .object({
    reasonForRejection: z
      .string({ error: "Rejection reason is required" })
      .trim()
      .min(1, { error: "Rejection reason cannot be empty" })
      .max(200, { error: "Can't exceed 200 characters" }),
  })
  .strict();

export const achievementQueryShcema = z
  .object({
    type: z.enum(AchievementType, {
      error: "Type must be ACHIEVEMENT or PROJECT",
    }),
  })
  .partial();

export type CreateAchievementInput = z.infer<typeof createAchievementSchema>;
export type UpdateAchievementInput = z.infer<typeof updateAchievementSchema>;
export type RejectAchievementInput = z.infer<typeof rejectAchievementSchema>;
export type AchievementQueryInput = z.infer<typeof achievementQueryShcema>;
