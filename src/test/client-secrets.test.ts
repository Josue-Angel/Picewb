import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sourceFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);
    return statSync(path).isDirectory()
      ? sourceFiles(path)
      : /\.(ts|tsx)$/.test(path)
        ? [path]
        : [];
  });
}

describe("límite de secretos", () => {
  it("no referencia secretos en módulos Client Component", () => {
    const offenders = sourceFiles(join(process.cwd(), "src"))
      .filter(
        (path) => !path.endsWith(".test.ts") && !path.endsWith(".test.tsx"),
      )
      .filter((path) => readFileSync(path, "utf8").startsWith('"use client"'))
      .filter((path) =>
        /SUPABASE_SERVICE_ROLE_KEY|env\.server|privateEnvironment/.test(
          readFileSync(path, "utf8"),
        ),
      );

    expect(offenders).toEqual([]);
  });

  it("marca los módulos privados y de servidor como server-only", () => {
    for (const path of [
      "src/domain/config/env.server.ts",
      "src/infrastructure/supabase/server.ts",
    ]) {
      expect(readFileSync(path, "utf8")).toContain('import "server-only"');
    }
  });
});
