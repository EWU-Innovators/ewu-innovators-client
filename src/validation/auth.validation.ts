import z from "zod";

export const signUpSchema = z
  .object({
    name: z
      .string({ error: "Name is required" })
      .min(2, { error: "Name must be at least 2 characters" })
      .max(50, { error: "Name cannot exceed 50 characters" })
      .trim(),

    email: z.email({ error: "Invalid email address" }).toLowerCase().trim(),

    password: z
      .string({ error: "Password is required" })
      .min(6, { error: "Password must be at least 6 characters" })
      .max(20)
      .regex(/[A-Z]/, {
        error: "Password must contain at least one uppercase letter",
      })
      .regex(/[a-z]/, {
        error: "Password must contain at least one lowercase letter",
      })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, {
        error: "Password must contain at least one special character",
      }),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.email({ error: "Please enter a valid email address" }),
  password: z
    .string({ error: "Password is required" })
    .min(6, { error: "Password must be at least 6 characters" }),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string({ error: "Current password is required" })
      .min(1, { error: "Current password is required" }),
    newPassword: z
      .string({ error: "New password is required" })
      .min(6, { error: "Password must be at least 6 characters" })
      .max(20, { error: "Password cannot exceed 20 characters" })
      .regex(/[A-Z]/, {
        error: "Password must contain at least one uppercase letter",
      })
      .regex(/[a-z]/, {
        error: "Password must contain at least one lowercase letter",
      })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, {
        error: "Password must contain at least one special character",
      }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const sendInvitationSchema = z.object({
  email: z
    .email({ error: "Please enter a valid email address" })
    .toLowerCase()
    .trim(),
  designation: z
    .string({ error: "Designation is required" })
    .trim()
    .min(2, { error: "Designation must be at least 2 characters" })
    .max(50, { error: "Designation cannot exceed 50 characters" }),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SendInvitationInput = z.infer<typeof sendInvitationSchema>;
