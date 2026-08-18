import "server-only";
import {
  EditorialAssistant,
  EditorialRequest,
  EditorialResult,
} from "@/domain/ports/editorial-assistant";

export class GroqEditorialAssistant implements EditorialAssistant {
  private apiKey: string | undefined;
  private model: string;

  constructor(apiKey?: string, model = "llama-3.3-70b-versatile") {
    this.apiKey = apiKey || process.env.GROQ_API_KEY;
    this.model = model;
  }

  async generateProposal<TInput, TOutput>(
    request: EditorialRequest<TInput>,
  ): Promise<EditorialResult<TOutput>> {
    const startTime = Date.now();

    if (!this.apiKey) {
      return {
        status: "provider_unavailable",
        missingFields: [],
        warnings: [
          "GROQ_API_KEY no configurada. Edición manual disponible sin asistente.",
        ],
        sourceRefs: [],
        providerName: "groq",
        latencyMs: Date.now() - startTime,
      };
    }

    try {
      const response = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: this.model,
            response_format: { type: "json_object" },
            temperature: 0.2,
            messages: [
              {
                role: "system",
                content:
                  "Eres un asistente editorial científico especializado en opto-mecatrónica, procesamiento de imágenes e IA. Debes devolver una respuesta estrictamente en JSON que contenga: { 'data': object, 'missingFields': string[], 'warnings': string[] }. NUNCA inventes datos no proporcionados; si un dato falta, regístralo en missingFields.",
              },
              {
                role: "user",
                content: JSON.stringify({
                  taskId: request.taskId,
                  inputData: request.inputData,
                  constraints: request.constraints,
                }),
              },
            ],
          }),
        },
      );

      if (!response.ok) {
        if (response.status === 429) {
          return {
            status: "rate_limited",
            missingFields: [],
            warnings: [
              "Límite de peticiones de Groq alcanzado. Reintente en unos momentos.",
            ],
            sourceRefs: [],
            providerName: "groq",
            latencyMs: Date.now() - startTime,
          };
        }
        return {
          status: "provider_unavailable",
          missingFields: [],
          warnings: [`Groq API devolvió código HTTP ${response.status}`],
          sourceRefs: [],
          providerName: "groq",
          latencyMs: Date.now() - startTime,
        };
      }

      const jsonResponse = await response.json();
      const rawContent = jsonResponse.choices?.[0]?.message?.content;

      if (!rawContent) {
        return {
          status: "validation_failed",
          missingFields: [],
          warnings: ["Groq devolvió un contenido vacío."],
          sourceRefs: [],
          providerName: "groq",
          latencyMs: Date.now() - startTime,
        };
      }

      const parsed = JSON.parse(rawContent);

      return {
        status: "success",
        data: parsed.data as TOutput,
        missingFields: parsed.missingFields || [],
        warnings: parsed.warnings || [],
        sourceRefs: [],
        providerName: "groq",
        latencyMs: Date.now() - startTime,
      };
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      return {
        status: "provider_unavailable",
        missingFields: [],
        warnings: [`Error de comunicación con Groq: ${errorMessage}`],
        sourceRefs: [],
        providerName: "groq",
        latencyMs: Date.now() - startTime,
      };
    }
  }
}
