import { z } from "zod";

export const quickAddJobSchema = z.object({
  title: z
    .string()
    .min(2, "Job title must be at least 2 characters")
    .max(200, "Job title must be less than 200 characters"),
  company: z
    .string()
    .min(2, "Company name must be at least 2 characters")
    .max(200, "Company name must be less than 200 characters"),
  location: z
    .string()
    .min(2, "Location must be at least 2 characters")
    .max(200, "Location must be less than 200 characters"),
  salary: z
    .string()
    .max(100, "Salary must be less than 100 characters")
    .optional()
    .nullable(),
  description: z
    .string()
    .max(5000, "Description must be less than 5000 characters")
    .optional()
    .nullable(),
  url: z
    .string()
    .url("Invalid job URL")
    .max(500, "URL must be less than 500 characters")
    .optional()
    .nullable(),
  source: z
    .enum([
      "MANUAL",
      "EXTENSION",
      "IMPORT",
      "WORKSOURCEWA",
      "INDEED",
      "LINKEDIN",
      "USAJOBS",
      "COMPANY_WEBSITE",
      "REFERRAL",
      "JOB_FAIR",
      "NETWORKING_EVENT",
      "OTHER",
    ])
    .default("EXTENSION"),
});

export type QuickAddJobInput = z.infer<typeof quickAddJobSchema>;
