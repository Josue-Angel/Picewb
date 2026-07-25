import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import { publicEnvironment } from "@/domain/config/env.public";

import type { PicewbSupabaseClient } from "./types";

/**
 * Crea un cliente ligado a cookies para Server Components y acciones futuras.
 * No usa service role y no requiere un proyecto activo durante Fase 1.
 */
export async function createServerSupabaseClient(): Promise<PicewbSupabaseClient | null> {
  const url = publicEnvironment.NEXT_PUBLIC_SUPABASE_URL;
  const key = publicEnvironment.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(values) {
        try {
          values.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Un Server Component no puede escribir cookies. Un middleware o una
          // Server Action asumirá la actualización cuando se implemente Auth.
        }
      },
    },
  });
}
