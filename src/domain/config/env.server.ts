import "server-only";

import { privateEnvSchema } from "./env.shared";

export function readPrivateEnvironment(
  source: Record<string, string | undefined> = process.env,
) {
  return privateEnvSchema.parse({
    NEXT_PUBLIC_SUPABASE_URL: source.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: source.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: source.SUPABASE_SERVICE_ROLE_KEY,
  });
}

export const privateEnvironment = readPrivateEnvironment();
