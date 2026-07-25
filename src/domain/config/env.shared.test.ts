import { describe, expect, it } from "vitest";

import { privateEnvSchema, publicEnvSchema } from "./env.shared";

const publicConfig = {
  NEXT_PUBLIC_SUPABASE_URL: "https://demo-project.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "demo-publishable-key",
};

describe("variables de entorno", () => {
  it("permite ejecutar Fase 1 sin credenciales", () => {
    expect(publicEnvSchema.parse({})).toEqual({});
    expect(privateEnvSchema.parse({})).toEqual({});
  });

  it("acepta la configuración pública completa", () => {
    expect(publicEnvSchema.parse(publicConfig)).toEqual(publicConfig);
  });

  it("rechaza una configuración pública parcial o inválida", () => {
    expect(() =>
      publicEnvSchema.parse({ NEXT_PUBLIC_SUPABASE_URL: "not-a-url" }),
    ).toThrow();
    expect(() =>
      publicEnvSchema.parse({
        NEXT_PUBLIC_SUPABASE_URL: publicConfig.NEXT_PUBLIC_SUPABASE_URL,
      }),
    ).toThrow(/deben configurarse juntas/);
  });

  it("mantiene la clave de servicio fuera del esquema público", () => {
    const parsed = publicEnvSchema.parse({
      ...publicConfig,
      SUPABASE_SERVICE_ROLE_KEY: "private-demo-value",
    });

    expect(parsed).not.toHaveProperty("SUPABASE_SERVICE_ROLE_KEY");
  });
});
