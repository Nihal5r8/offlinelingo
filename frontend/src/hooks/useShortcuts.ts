import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface ShortcutsProps {
  onRecordToggle?: () => void;
  onTranslate?: () => void;
  onCopy?: () => void;
  onCancel?: () => void;
}

export function useShortcuts({
  onRecordToggle,
  onTranslate,
  onCopy,
  onCancel,
}: ShortcutsProps = {}) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input or textarea
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }

      // Ctrl + R (Record)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r") {
        e.preventDefault();
        onRecordToggle?.();
      }

      // Ctrl + Enter (Translate)
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        onTranslate?.();
      }

      // Ctrl + C (Copy) -> Only trigger if no text is selected natively
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "c") {
        const selection = window.getSelection();
        if (!selection || selection.toString().length === 0) {
          e.preventDefault();
          onCopy?.();
        }
      }

      // Ctrl + Shift + H (History)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "h") {
        e.preventDefault();
        navigate("/history");
      }

      // Escape (Cancel)
      if (e.key === "Escape") {
        e.preventDefault();
        onCancel?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onRecordToggle, onTranslate, onCopy, onCancel, navigate]);
}
