"use server";

import { GroqEditorialAssistant } from "@/infrastructure/assistant/groq-adapter";
import { EditorialResult } from "@/domain/ports/editorial-assistant";

export async function testGroqAssistantAction(
  inputText: string,
  taskId: string,
): Promise<EditorialResult<unknown>> {
  const assistant = new GroqEditorialAssistant();

  return await assistant.generateProposal({
    taskId,
    schemaVersion: "1.0",
    inputData: { rawText: inputText },
    language: "es",
    constraints: [
      "Extraer únicamente datos sustentados en el texto de entrada.",
      "Identificar cualquier campo ausente en missingFields.",
      "Devolver estructura JSON estrictamente tipada.",
    ],
    correlationId: `test-${Date.now()}`,
  });
}
