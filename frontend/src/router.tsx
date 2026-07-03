import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "@/layouts";
import {
  HomePage,
  TranslatePage,
  HistoryPage,
  SettingsPage,
  AboutPage,
  NotFoundPage,
} from "@/pages";
import { ROUTES } from "@/utils";

/**
 * Application router configuration.
 *
 * Uses React Router v7 data router with a single root layout.
 * All pages are direct children — flat routing for simplicity.
 * Nested layouts can be added later for research feature sections.
 */
export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.HOME, element: <HomePage /> },
      { path: ROUTES.TRANSLATE, element: <TranslatePage /> },
      { path: ROUTES.HISTORY, element: <HistoryPage /> },
      { path: ROUTES.SETTINGS, element: <SettingsPage /> },
      { path: ROUTES.ABOUT, element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
