import { z } from "zod";
import { CURRENCY_CODES } from "@/constants/currencies";

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .email("Enter a valid email address.");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
});

export const registerSchema = z
  .object({
    email,
    username: z
      .string()
      .trim()
      .min(3, "Use at least 3 characters.")
      .max(50, "Keep it to 50 characters or fewer."),
    firstName: z
      .string()
      .trim()
      .min(1, "Enter your first name.")
      .max(100, "Keep it to 100 characters or fewer."),
    lastName: z
      .string()
      .trim()
      .min(1, "Enter your last name.")
      .max(100, "Keep it to 100 characters or fewer."),

    currency: z.enum(CURRENCY_CODES, {
      errorMap: () => ({ message: "Choose a currency." }),
    }),
    password: z
      .string()
      .min(8, "Use at least 8 characters.")
      .max(72, "Use 72 characters or fewer.")
      .regex(/\d/, "Include at least one number."),
    confirmPassword: z.string().min(1, "Confirm your password."),
  })
  .refine((values) => values.password === values.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords don't match.",
  });
