/**
 * Constants used throughout the application.
 */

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

