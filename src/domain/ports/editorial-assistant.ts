export interface EditorialRequest<TInput = unknown> {
  taskId: string;
  schemaVersion: string;
  inputData: TInput;
  language: "es";
  constraints?: string[];
  correlationId: string;
}

export type EditorialStatus =
  | "success"
  | "validation_failed"
  | "provider_unavailable"
  | "rate_limited"
  | "safety_blocked";

export interface EditorialResult<TOutput = unknown> {
  status: EditorialStatus;
  data?: TOutput;
  missingFields: string[];
  warnings: string[];
  sourceRefs: Array<{ field: string; refId: string }>;
  providerName: "groq" | "mock";
  latencyMs: number;
}

export interface EditorialAssistant {
  generateProposal<TInput, TOutput>(
    request: EditorialRequest<TInput>,
  ): Promise<EditorialResult<TOutput>>;
}
