import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("server-only", () => ({}));

import { GroqEditorialAssistant } from "./groq-adapter";

describe("GroqEditorialAssistant", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("devuelve provider_unavailable cuando no existe GROQ_API_KEY", async () => {
    const assistant = new GroqEditorialAssistant("");
    const result = await assistant.generateProposal({
      taskId: "test-task",
      schemaVersion: "1.0",
      inputData: { text: "muestra" },
      language: "es",
      correlationId: "corr-1",
    });

    expect(result.status).toBe("provider_unavailable");
    expect(result.warnings[0]).toContain("GROQ_API_KEY no configurada");
  });

  it("procesa respuesta exitosa simulada de Groq API", async () => {
    const fakeResponseBody = {
      choices: [
        {
          message: {
            content: JSON.stringify({
              data: { title: "Resumen científico" },
              missingFields: ["fecha"],
              warnings: [],
            }),
          },
        },
      ],
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => fakeResponseBody,
    } as unknown as Response);

    const assistant = new GroqEditorialAssistant("gsk_fake_key_12345");
    const result = await assistant.generateProposal({
      taskId: "test-task",
      schemaVersion: "1.0",
      inputData: { text: "muestra" },
      language: "es",
      correlationId: "corr-1",
    });

    expect(result.status).toBe("success");
    expect(result.data).toEqual({ title: "Resumen científico" });
    expect(result.missingFields).toEqual(["fecha"]);
    expect(result.providerName).toBe("groq");
  });
});
