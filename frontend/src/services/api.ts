import { apiClient } from "./api-client";
import type { TranslationResult } from "@/types";

export interface HealthResponse {
  status: string;
  device: string;
  loaded_models: string[];
  model_versions: Record<string, string>;
  supported_languages: string[];
}

export const api = {
  getHealth: () => apiClient.get<HealthResponse>("/health"),
  getLanguages: () => apiClient.get<Record<string, Record<string, string>>>("/languages"),
  recordAudio: () => apiClient.post<{ audio_path: string }>("/record"),
  translateAudio: (source: string, target: string, mode: string = "manual") =>
    apiClient.post<TranslationResult>("/translate", {
      source_language: source,
      target_language: target,
      mode,
    }),
};
