import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email address is required")
    .pipe(z.email("Please enter a valid email address")),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
