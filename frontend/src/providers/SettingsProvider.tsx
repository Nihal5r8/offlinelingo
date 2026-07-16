import React, { createContext, useContext, useState, useEffect } from "react";

interface SettingsState {
  backendUrl: string;
  animationsEnabled: boolean;
  autoPlayAudio: boolean;
  autoCopyTranslation: boolean;
  rememberLastLanguages: boolean;
  lastSourceLanguage: string;
  lastTargetLanguage: string;
}

const defaultSettings: SettingsState = {
  backendUrl: "http://127.0.0.1:8000",
  animationsEnabled: true,
  autoPlayAudio: false,
  autoCopyTranslation: false,
  rememberLastLanguages: true,
  lastSourceLanguage: "English",
  lastTargetLanguage: "Hindi",
};

interface SettingsContextType {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SettingsState>(() => {
    const saved = localStorage.getItem("offlinelingo_settings");
    if (saved) {
      try {
        return { ...defaultSettings, ...JSON.parse(saved) };
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
    return defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem("offlinelingo_settings", JSON.stringify(settings));
  }, [settings]);

  const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
