/**
 * Translation service — handles all translation pipeline API calls.
 *
 * Placeholder implementations that will be wired to the backend
 * once the API layer is built on the Python side.
 */

import type { TranslationResult } from "@/types";

export const translationService = {
  /**
   * Send audio for the full translation pipeline.
   */
  async translateAudio(
    _audioBlob: Blob,
    _sourceLanguage: string,
    _targetLanguage: string,
    _autoDetect: boolean
  ): Promise<TranslationResult> {
    // Will be implemented when backend API is ready
    throw new Error("Not implemented — backend API required");
  },

  /**
   * Translate text directly (skip STT).
   */
  async translateText(
    _text: string,
    _sourceLanguage: string,
    _targetLanguage: string
  ): Promise<TranslationResult> {
    // Will be implemented when backend API is ready
    throw new Error("Not implemented — backend API required");
  },
};
