import { z } from "zod";

export const otherService = "other";

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  phone: z.string().trim().max(30).refine(
    value => /^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7,
    "Enter a valid phone number.",
  ),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  service: z.string({ error: issue => issue.input === undefined ? "Select a service." : undefined }).trim().min(1, "Select a service.").max(120),
  description: z.string().trim().min(1, "Enter your project details.").max(5000),
  sourcePage: z.string().trim().max(300).refine(
    value => value === "" || /^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(value),
    "Invalid source page.",
  ).optional(),
});
