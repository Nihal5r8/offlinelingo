/**
 * Supported language names matching the Python LANGUAGES registry.
 */
export type LanguageName =
  | "English"
  | "Hindi"
  | "Telugu"
  | "Tamil"
  | "Kannada"
  | "Malayalam"
  | "Marathi"
  | "Gujarati"
  | "Punjabi"
  | "Bengali"
  | "Odia"
  | "Assamese";

/**
 * Language metadata from the backend registry.
 */
export interface Language {
  name: LanguageName;
  whisper: string;
  nllb: string;
  tts: string | null;
}
