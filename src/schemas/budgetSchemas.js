import { z } from "zod";
import { BUDGET_CATEGORIES } from "@/constants/categories";
import { MONTHS } from "@/constants/time";
import { amountSchema } from "@/schemas/commonSchemas";

export const budgetCreateSchema = z.object({
  category: z.enum(BUDGET_CATEGORIES, {
    errorMap: () => ({ message: "Choose a category." }),
  }),
  amount: amountSchema,
  budget_cycle: z.enum(["WEEKLY", "MONTHLY", "YEARLY"], {
    errorMap: () => ({ message: "Choose a period." }),
  }),
});

export const budgetEditSchema = z.object({
  amount: amountSchema,
  budget_cycle: z.enum(["WEEKLY", "MONTHLY", "YEARLY"], {
    errorMap: () => ({ message: "Choose a period." }),
  }),
});
