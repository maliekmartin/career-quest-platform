import { z } from "zod";

/**
 * Centralized environment variable validation
 * This file validates all required environment variables at application startup
 * and provides type-safe access throughout the application
 */

const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  // Authentication
  JWT_SECRET: z
    .string()
    .min(32, "JWT_SECRET must be at least 32 characters for security"),

  // Email Service (Resend)
  RESEND_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().optional(), // Format: "Name <email@domain.com>" or "email@domain.com"

  // Supabase (Storage & Real-time)
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),

  // AI Services
  ANTHROPIC_API_KEY: z.string().optional(),
  AFFINDA_API_KEY: z.string().optional(),

  // Stripe Payment Processing
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  STRIPE_PRICE_ID: z.string().optional(),

  // Job Board APIs
  RAPIDAPI_KEY: z.string().optional(),
  JSEARCH_ENDPOINT: z.string().optional(),
  USAJOBS_API_KEY: z.string().optional(),
  USAJOBS_USER_AGENT: z.string().optional(), // Usually an email for USAJobs API

  // BLS API
  BLS_API_KEY: z.string().optional(),

  // Application Configuration
  NEXT_PUBLIC_APP_URL: z
    .string()
    .url()
    .default("http://localhost:3000"),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  // Job Sync Configuration
  CRON_SECRET: z.string().optional(),
  JOB_STALE_THRESHOLD_HOURS: z.string().optional(),
  DEFAULT_LOCATION: z.string().optional(),
});

// Parse and validate environment variables
function validateEnv() {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.issues.map((err: z.ZodIssue) => {
        return `  - ${err.path.join(".")}: ${err.message}`;
      });

      console.error("❌ Environment variable validation failed:");
      console.error(missingVars.join("\n"));
      console.error(
        "\nPlease check your .env file and ensure all required variables are set."
      );

      // In development, provide helpful tips
      if (process.env.NODE_ENV === "development") {
        console.error("\n💡 Tip: Copy .env.example to .env and fill in the values:");
        console.error("   cp .env.example .env");
      }

      throw new Error("Environment validation failed");
    }
    throw error;
  }
}

// Export validated environment variables
export const env = validateEnv();

// Type-safe environment variable access
export type Env = z.infer<typeof envSchema>;
