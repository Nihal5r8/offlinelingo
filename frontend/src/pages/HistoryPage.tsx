import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Trash2, Download, ArrowLeft, Clock } from "lucide-react";
import { Link } from "react-router-dom";

import { useHistory, useSettings } from "@/providers";
import { ROUTES } from "@/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PageContainer, PageHeader, GlassCard, AudioPlayer } from "@/components/shared";

export default function HistoryPage() {
  const { history, removeEntry, clearHistory, exportHistory } = useHistory();
  const { settings } = useSettings();
  
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredHistory = React.useMemo(() => {
    if (!searchQuery.trim()) return history;
    const lowerQuery = searchQuery.toLowerCase();
    return history.filter(
      (entry) =>
        entry.original_text.toLowerCase().includes(lowerQuery) ||
        entry.translated_text.toLowerCase().includes(lowerQuery) ||
        entry.source_language.toLowerCase().includes(lowerQuery) ||
        entry.target_language.toLowerCase().includes(lowerQuery)
    );
  }, [history, searchQuery]);

  return (
    <PageContainer maxWidth="md">
      <div className="py-6 mb-8 flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild className="-ml-4 text-text-muted hover:text-text-base">
          <Link to={ROUTES.HOME}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Translator
          </Link>
        </Button>
      </div>

      <PageHeader 
        title="Translation History" 
        description="Review and export your past translations. Everything is stored locally on your device."
      />

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted z-10" />
          <Input
            type="text"
            placeholder="Search translations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-full pl-9 pr-4"
          />
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={() => exportHistory("json")}
            disabled={history.length === 0}
            className="flex-1 sm:flex-none"
          >
            <Download className="mr-2 h-4 w-4" />
            JSON
          </Button>
          <Button 
            variant="secondary" 
            size="sm" 
            onClick={() => exportHistory("csv")}
            disabled={history.length === 0}
            className="flex-1 sm:flex-none"
          >
            <Download className="mr-2 h-4 w-4" />
            CSV
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearHistory}
            disabled={history.length === 0}
            className="text-status-error hover:bg-status-error/10 hover:text-status-error ml-2"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        <AnimatePresence mode="popLayout">
          {filteredHistory.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 text-center border border-dashed border-border-subtle rounded-xl"
            >
              <Clock className="mx-auto h-8 w-8 text-text-muted opacity-50 mb-4" />
              <p className="text-text-muted">
                {searchQuery ? "No translations match your search." : "Your translation history is empty."}
              </p>
            </motion.div>
          ) : (
            filteredHistory.map((entry) => (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <GlassCard className="p-6 relative group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs bg-bg-primary/50">
                        {entry.source_language} &rarr; {entry.target_language}
                      </Badge>
                      <span className="text-[10px] text-text-muted">
                        {new Date(entry.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => removeEntry(entry.id)}
                      className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity text-text-muted hover:text-status-error hover:bg-status-error/10 absolute top-4 right-4"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Recognized</p>
                      <p className="text-sm text-text-base">{entry.original_text}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-accent-base uppercase tracking-wider mb-2">Translation</p>
                      <p className="text-sm text-text-base font-medium">{entry.translated_text}</p>
                    </div>
                  </div>

                  {entry.audio_path && (
                    <div className="mt-6 pt-4 border-t border-border-subtle">
                      <AudioPlayer 
                        audioUrl={`${settings.backendUrl}/audio/${entry.audio_path.split(/[\\/]/).pop()}`} 
                        className="h-10 max-w-sm"
                      />
                    </div>
                  )}
                </GlassCard>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </PageContainer>
  );
}
