
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.string().transform(val => parseInt(val, 10)).default("5000"),
  ANTHROPIC_API_KEY: z.string().min(1, "Anthropic API key is required"),
  DATABASE_URL: z.string().optional(),
  SESSION_SECRET: z.string().min(32, "Session secret must be at least 32 characters"),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(): Env {
  try {
    return envSchema.parse(process.env);
  } catch (error) {
    console.error("Environment validation failed:", error);
    process.exit(1);
  }
}

export const env = validateEnv();
