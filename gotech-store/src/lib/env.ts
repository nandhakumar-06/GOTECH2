import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),

  // EmailJS Configuration
  NEXT_PUBLIC_EMAILJS_SERVICE_ID: z.string().optional(),
  NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: z.string().optional(),
  NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: z.string().optional(),

  // Add server-side secrets here (e.g. DATABASE_URL, STRIPE_SECRET_KEY)
  // These will be strictly validated at runtime, preventing silent failures or leaks.
});

// Validate `process.env` against our schema
const env = envSchema.safeParse(process.env);

if (!env.success) {
  console.error(
    "❌ Invalid environment variables:",
    env.error.flatten().fieldErrors
  );
  throw new Error("Invalid environment variables");
}

export const serverEnv = env.data;
