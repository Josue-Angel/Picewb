"use client";

import { createBrowserClient } from "@supabase/ssr";

import { publicEnvironment } from "@/domain/config/env.public";

import type { PicewbSupabaseClient } from "./types";

/** Devuelve null cuando Supabase no está configurado; es el modo esperado en Fase 1. */
export function createBrowserSupabaseClient(): PicewbSupabaseClient | null {
  const url = publicEnvironment.NEXT_PUBLIC_SUPABASE_URL;
  const key = publicEnvironment.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return url && key ? createBrowserClient(url, key) : null;
}
