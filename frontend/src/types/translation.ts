/**
 * Result of the full translation pipeline.
 * Mirrors the dict returned by OfflineLingoPipeline.run().
 */
export interface TranslationResult {
  detected_language: string;
  confidence: number;
  original_text: string;
  translated_text: string;
  audio_path: string;
}

/**
 * Pipeline processing stages for UI feedback.
 */
export type PipelineStage =
  | "idle"
  | "recording"
  | "transcribing"
  | "translating"
  | "synthesizing"
  | "complete"
  | "error";

/**
 * A single entry in the translation history.
 */
export interface TranslationEntry {
  id: string;
  timestamp: string;
  source_language: string;
  target_language: string;
  original_text: string;
  translated_text: string;
  confidence: number;
  audio_path?: string;
}
