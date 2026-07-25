import { z } from "zod";

const optionalString = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().min(1).optional(),
);

export const publicEnvSchema = z
  .object({
    NEXT_PUBLIC_SUPABASE_URL: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z.url().optional(),
    ),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString,
  })
  .superRefine((environment, context) => {
    const hasUrl = Boolean(environment.NEXT_PUBLIC_SUPABASE_URL);
    const hasKey = Boolean(environment.NEXT_PUBLIC_SUPABASE_ANON_KEY);

    if (hasUrl !== hasKey) {
      context.addIssue({
        code: "custom",
        message:
          "Las variables públicas de Supabase deben configurarse juntas.",
      });
    }
  });

export const privateEnvSchema = publicEnvSchema.and(
  z.object({
    SUPABASE_SERVICE_ROLE_KEY: optionalString,
  }),
);

export type PublicEnvironment = z.infer<typeof publicEnvSchema>;
export type PrivateEnvironment = z.infer<typeof privateEnvSchema>;
