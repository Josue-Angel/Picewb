import { publicEnvSchema } from "./env.shared";

export function readPublicEnvironment(
  source: Record<string, string | undefined> = process.env,
) {
  return publicEnvSchema.parse({
    NEXT_PUBLIC_SUPABASE_URL: source.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: source.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
}

export const publicEnvironment = readPublicEnvironment();
