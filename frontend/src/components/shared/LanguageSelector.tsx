import * as React from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  disabled?: boolean;
  loading?: boolean;
}

export function LanguageSelector({ value, onChange, options, disabled, loading }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const [dropdownPos, setDropdownPos] = React.useState<{ top: number; left: number } | null>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);

  // Close on outside click — checks both the button and the portal dropdown
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedButton = buttonRef.current?.contains(target);
      const clickedDropdown = dropdownRef.current?.contains(target);
      if (!clickedButton && !clickedDropdown) {
        setIsOpen(false);
        setDropdownPos(null);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search when opened
  React.useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isOpen]);

  // Recalculate position on scroll/resize while open
  React.useLayoutEffect(() => {
    if (!isOpen) return;
    
    const updatePos = () => {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setDropdownPos({
            top: rect.bottom + 8,
            left: rect.left + rect.width / 2,
          });
        }
      }
    };
    
    window.addEventListener("scroll", updatePos, true);
    window.addEventListener("resize", updatePos);
    
    return () => {
      window.removeEventListener("scroll", updatePos, true);
      window.removeEventListener("resize", updatePos);
    };
  }, [isOpen]);

  const toggleOpen = () => {
    if (!isOpen) {
      // Synchronously set position so the portal renders immediately
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        setDropdownPos({
          top: rect.bottom + 8,
          left: rect.left + rect.width / 2,
        });
      }
      setIsOpen(true);
    } else {
      setIsOpen(false);
      setDropdownPos(null);
      setSearch("");
    }
  };

  const filtered = options.filter((lang) =>
    lang.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Button 
        ref={buttonRef}
        variant="ghost" 
        className={cn(
          "rounded-full px-6 h-10 min-w-[140px] transition-all",
          loading 
            ? "bg-transparent border border-transparent" 
            : "bg-transparent hover:bg-bg-glass-hover hover:shadow-soft border border-transparent animate-fade-in"
        )}
        onClick={toggleOpen}
        disabled={disabled || loading}
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin text-text-muted mr-2" />
            <span className="text-text-muted text-sm">Loading…</span>
          </>
        ) : (
          <>
            <span className="font-medium text-text-base mr-2">{value}</span>
            <ChevronDown className="h-4 w-4 opacity-50 text-text-muted" />
          </>
        )}
      </Button>

      {createPortal(
        <AnimatePresence>
          {isOpen && dropdownPos && (
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              style={{
                position: "fixed",
                top: dropdownPos.top,
                left: dropdownPos.left,
                transform: "translateX(-50%)",
                zIndex: 9999,
              }}
              className="w-52 rounded-xl bg-bg-glass border border-border-subtle shadow-floating overflow-hidden flex flex-col"
            >
              {/* Search input */}
              <div className="flex items-center gap-2 px-3 py-2 border-b border-border-subtle">
                <Search className="h-3.5 w-3.5 text-text-muted shrink-0" />
                <Input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search…"
                  className="w-full bg-transparent border-0 shadow-none ring-0 outline-none focus:ring-0 focus-visible:outline-none h-auto p-0 rounded-none"
                />
              </div>

              {/* Options list */}
              <div className="max-h-64 overflow-y-auto py-1">
                {filtered.length === 0 ? (
                  <div className="px-4 py-3 text-sm text-text-muted text-center">
                    No languages found
                  </div>
                ) : (
                  filtered.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        onChange(lang);
                        setIsOpen(false);
                        setDropdownPos(null);
                        setSearch("");
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-text-muted hover:text-text-base hover:bg-bg-glass-hover transition-colors flex items-center justify-between"
                    >
                      {lang}
                      {value === lang && <Check className="h-3 w-3 text-accent-base" />}
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
