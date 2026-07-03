/**
 * Constants used throughout the application.
 */

import type { LanguageName } from "@/types";

/** All supported language names — mirrors Python LANGUAGES dict keys */
export const SUPPORTED_LANGUAGES: LanguageName[] = [
  "English",
  "Hindi",
  "Telugu",
  "Tamil",
  "Kannada",
  "Malayalam",
  "Marathi",
  "Gujarati",
  "Punjabi",
  "Bengali",
  "Odia",
  "Assamese",
];

/** Languages with experimental STT support */
export const EXPERIMENTAL_STT_LANGUAGES: LanguageName[] = ["Punjabi"];

/** Application metadata */
export const APP_NAME = "OfflineLingo";
export const APP_DESCRIPTION =
  "Offline AI-powered speech translation across Indian languages";
export const APP_VERSION = "1.0.0";

/** Route paths — single source of truth for navigation */
export const ROUTES = {
  HOME: "/",
  TRANSLATE: "/translate",
  HISTORY: "/history",
  SETTINGS: "/settings",
  ABOUT: "/about",
} as const;
