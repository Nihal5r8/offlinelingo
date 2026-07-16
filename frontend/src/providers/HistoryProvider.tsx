import React, { createContext, useContext, useState, useEffect } from "react";
import type { TranslationEntry } from "@/types";

interface HistoryContextType {
  history: TranslationEntry[];
  addEntry: (entry: Omit<TranslationEntry, "id" | "timestamp">) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
  exportHistory: (format: "json" | "csv") => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<TranslationEntry[]>(() => {
    const saved = localStorage.getItem("offlinelingo_history");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("offlinelingo_history", JSON.stringify(history));
  }, [history]);

  const addEntry = (entry: Omit<TranslationEntry, "id" | "timestamp">) => {
    const newEntry: TranslationEntry = {
      ...entry,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
    };
    // Prepend to history
    setHistory((prev) => [newEntry, ...prev]);
  };

  const removeEntry = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const exportHistory = (format: "json" | "csv") => {
    if (history.length === 0) return;

    let dataStr = "";
    let mimeType = "";
    let extension = "";

    if (format === "json") {
      dataStr = JSON.stringify(history, null, 2);
      mimeType = "application/json";
      extension = "json";
    } else if (format === "csv") {
      const headers = ["Timestamp", "Source", "Target", "Confidence", "Recognized", "Translated"];
      const rows = history.map(h => [
        h.timestamp,
        h.source_language,
        h.target_language,
        h.confidence.toString(),
        `"${h.original_text.replace(/"/g, '""')}"`,
        `"${h.translated_text.replace(/"/g, '""')}"`
      ]);
      dataStr = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
      mimeType = "text/csv";
      extension = "csv";
    }

    const blob = new Blob([dataStr], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `offlinelingo-history.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <HistoryContext.Provider value={{ history, addEntry, removeEntry, clearHistory, exportHistory }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (context === undefined) {
    throw new Error("useHistory must be used within a HistoryProvider");
  }
  return context;
}
