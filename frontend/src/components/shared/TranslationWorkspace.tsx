import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Download,
  Copy, Check,
  Mic, Activity, Languages
} from "lucide-react";

import { cn } from "#lib/utils.ts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  GlassCard, MicrophoneButton, WaveformPlaceholder, AudioPlayer,
  LanguageSelector
} from "@/components/shared";
import { api } from "@/services";
import { useHistory, useSettings } from "@/providers";
import { useShortcuts } from "@/hooks";

/* ── Pipeline Stage Types ─────────────────────────────────── */

type StageState = "idle" | "active" | "processing" | "success";

interface PipelineStages {
  input: StageState;
  stt: StageState;
  translate: StageState;
  tts: StageState;
}

const IDLE_STAGES: PipelineStages = {
  input: "idle",
  stt: "idle",
  translate: "idle",
  tts: "idle",
};

/* ── TranslationWorkspace ─────────────────────────────────── */

export function TranslationWorkspace() {
  const { settings, updateSetting } = useSettings();
  const { addEntry } = useHistory();
  const queryClient = useQueryClient();

  const [sourceLang, setSourceLang] = React.useState(settings.lastSourceLanguage);
  const [targetLang, setTargetLang] = React.useState(settings.lastTargetLanguage);

  const [copiedOriginal, setCopiedOriginal] = React.useState(false);
  const [copiedTranslation, setCopiedTranslation] = React.useState(false);
  // Timestamp set on successful translation to bypass browser audio caching.
  const [audioTimestamp, setAudioTimestamp] = React.useState(0);

  // Pipeline animation state
  const [pipelineStages, setPipelineStages] = React.useState<PipelineStages>(IDLE_STAGES);
  const [completedTimings, setCompletedTimings] = React.useState<Record<string, number> | null>(null);
  const animationTimers = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearAnimationTimers = () => {
    animationTimers.current.forEach(clearTimeout);
    animationTimers.current = [];
  };

  const { data: languagesData, isLoading: isLanguagesLoading } = useQuery({
    queryKey: ["languages"],
    queryFn: api.getLanguages,
  });

  const supportedLanguages = languagesData ? Object.keys(languagesData) : [];

  const recordMutation = useMutation({
    mutationFn: api.recordAudio,
    onError: (error) => toast.error(error.message || "Recording failed"),
  });

  const translateMutation = useMutation({
    mutationFn: () => api.translateAudio(sourceLang, targetLang, "manual"),
    onSuccess: (data) => {
      toast.success("Translation complete");

      // Update audio timestamp to bust browser cache on the new translated.wav
      setAudioTimestamp(Date.now());

      // Animate completion with real stage_timings
      animateCompletion(data.stage_timings);

      addEntry({
        source_language: sourceLang,
        target_language: targetLang,
        original_text: data.recognized_text,
        translated_text: data.translated_text,
        confidence: data.confidence,
        audio_path: data.generated_audio_path,
      });

      if (settings.rememberLastLanguages) {
        updateSetting("lastSourceLanguage", sourceLang);
        updateSetting("lastTargetLanguage", targetLang);
      }

      if (settings.autoCopyTranslation) {
        handleCopy(data.translated_text, "translation");
      }
    },
    onError: (error) => {
      // Reset pipeline on error
      setPipelineStages(IDLE_STAGES);
      setCompletedTimings(null);
      clearAnimationTimers();

      toast.error("Translation failed", {
        description: error.message,
        action: { label: "Retry", onClick: () => translateMutation.mutate() },
      });
    },
  });

  /**
   * After the backend returns, replay the pipeline stages with real timings.
   * Each stage transitions: processing → success after its actual duration.
   */
  const animateCompletion = (timings: Record<string, number>) => {
    clearAnimationTimers();
    setCompletedTimings(timings);

    // Input is already done
    setPipelineStages({
      input: "success",
      stt: "processing",
      translate: "idle",
      tts: "idle",
    });

    const sttMs = (timings.stt || 0) * 1000;
    const transMs = (timings.translation || 0) * 1000;
    const ttsMs = (timings.tts || 0) * 1000;

    // Scale factor — animate proportionally but cap so it doesn't feel too slow
    // Use a minimum of 300ms and a max of 1500ms per stage for UX
    const scale = (ms: number) => Math.max(300, Math.min(ms, 1500));

    // STT completes → Translate starts
    const t1 = setTimeout(() => {
      setPipelineStages({
        input: "success",
        stt: "success",
        translate: "processing",
        tts: "idle",
      });
    }, scale(sttMs));
    animationTimers.current.push(t1);

    // Translate completes → TTS starts
    const t2 = setTimeout(() => {
      setPipelineStages({
        input: "success",
        stt: "success",
        translate: "success",
        tts: "processing",
      });
    }, scale(sttMs) + scale(transMs));
    animationTimers.current.push(t2);

    // TTS completes → All done
    const t3 = setTimeout(() => {
      setPipelineStages({
        input: "success",
        stt: "success",
        translate: "success",
        tts: "success",
      });
    }, scale(sttMs) + scale(transMs) + scale(ttsMs));
    animationTimers.current.push(t3);
  };

  const handleMicClick = async () => {
    if (recordMutation.isPending || translateMutation.isPending) return;

    // Reset previous mutation results and audio player immediately to clear stale state
    translateMutation.reset();
    setCompletedTimings(null);
    setPipelineStages({
      input: "active",
      stt: "idle",
      translate: "idle",
      tts: "idle",
    });

    try {
      await recordMutation.mutateAsync();

      // Recording done → translating
      setPipelineStages({
        input: "success",
        stt: "processing",
        translate: "processing",
        tts: "idle",
      });

      await translateMutation.mutateAsync();
    } catch (e) {
      // Handled by onError
    }
  };

  const cancelOperations = () => {
    if (recordMutation.isPending || translateMutation.isPending) {
      queryClient.cancelQueries();
      setPipelineStages(IDLE_STAGES);
      setCompletedTimings(null);
      clearAnimationTimers();
      toast.info("Operation cancelled");
    }
  };

  const handleCopy = async (text: string, type: "original" | "translation") => {
    if (!text) return;
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        success = true;
      }
    } catch (err) {
      console.warn("Clipboard API failed, trying fallback copy:", err);
    }

    if (!success) {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textArea);
      } catch (err) {
        console.error("Fallback copy failed:", err);
      }
    }

    if (success) {
      if (type === "original") {
        setCopiedOriginal(true);
        setTimeout(() => setCopiedOriginal(false), 2000);
        toast.success("Recognized speech copied");
      } else {
        setCopiedTranslation(true);
        setTimeout(() => setCopiedTranslation(false), 2000);
        toast.success("Translation copied");
      }
    } else {
      toast.error("Failed to copy text. Please select and copy manually.");
    }
  };

  const downloadText = (text: string, filename: string) => {
    if (!text) return;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`${filename} downloaded`);
  };

  const isRecording = recordMutation.isPending;
  const isTranslating = translateMutation.isPending;
  const isProcessing = isRecording || isTranslating;
  const result = translateMutation.data;

  useShortcuts({
    onRecordToggle: handleMicClick,
    onTranslate: () => !isProcessing && translateMutation.mutate(),
    onCopy: () => result && handleCopy(result.translated_text, "translation"),
    onCancel: cancelOperations,
  });

  const audioFilename = result?.generated_audio_path?.split(/[\\/]/).pop();
  // Append audioTimestamp to bust the browser cache. The backend always writes to
  // translated.wav, so the URL never changes — this forces a fresh fetch each time.
  const audioUrl = audioFilename
    ? `${settings.backendUrl}/audio/${audioFilename}?t=${audioTimestamp}`
    : undefined;

  // Determine if any pipeline stage is non-idle (show the pipeline)
  const isPipelineActive = Object.values(pipelineStages).some(s => s !== "idle");

  // Cleanup timers on unmount
  React.useEffect(() => {
    return () => clearAnimationTimers();
  }, []);

  return (
    <div className="premium-panel flex flex-col items-center gap-10 rounded-[var(--radius-xlarge)] p-8 md:p-12 w-full relative">
      
      {/* Visual Workflow: Source -> Mic -> Target */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-2xl gap-8 z-10">
        
        {/* Source Language */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Source</span>
          <div className="rounded-full bg-bg-primary/50 p-1.5 shadow-inner ring-1 ring-border-subtle">
            <LanguageSelector 
              value={sourceLang}
              onChange={setSourceLang}
              options={supportedLanguages}
              disabled={isProcessing}
              loading={isLanguagesLoading}
            />
          </div>
        </div>
        
        {/* Microphone / Processing Indicator */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          <MicrophoneButton 
            isRecording={isRecording} 
            onToggle={handleMicClick}
            disabled={isTranslating}
          />
          <div className="h-6 w-full flex items-center justify-center">
            {isRecording && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[11px] font-mono text-status-error uppercase tracking-widest animate-pulse"
              >
                Recording...
              </motion.span>
            )}
            {isTranslating && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[11px] font-mono text-accent-base uppercase tracking-widest animate-pulse"
              >
                Translating...
              </motion.span>
            )}
          </div>
        </div>
        
        {/* Target Language */}
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-accent-base">Target</span>
          <div className="rounded-full bg-bg-primary/50 p-1.5 shadow-inner ring-1 ring-border-subtle">
            <LanguageSelector 
              value={targetLang}
              onChange={setTargetLang}
              options={supportedLanguages}
              disabled={isProcessing}
              loading={isLanguagesLoading}
            />
          </div>
        </div>

      </div>

      {/* ── Live Pipeline Visualization ── */}
      <AnimatePresence>
        {isPipelineActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full z-10"
          >
            <GlassCard className="flex flex-col justify-center p-6 relative overflow-hidden">
              <h3 className="text-[10px] font-semibold uppercase tracking-widest text-text-subtle mb-4">Live Pipeline</h3>
              
              <div className="flex items-center justify-between px-2 md:px-8">
                <PipelineNode 
                  icon={<Mic />} 
                  label="Input" 
                  state={pipelineStages.input}
                  timing={completedTimings && pipelineStages.input === "success" ? null : undefined}
                />
                <PipelineEdge active={pipelineStages.input === "active" || pipelineStages.stt !== "idle"} />
                
                <PipelineNode 
                  icon={<Activity />} 
                  label="STT" 
                  state={pipelineStages.stt}
                  timing={completedTimings?.stt}
                />
                <PipelineEdge active={pipelineStages.stt === "processing" || pipelineStages.translate !== "idle"} />
                
                <PipelineNode 
                  icon={<Languages />} 
                  label="Translate" 
                  state={pipelineStages.translate}
                  timing={completedTimings?.translation}
                />
                <PipelineEdge active={pipelineStages.translate === "processing" || pipelineStages.tts !== "idle"} />
                
                <PipelineNode 
                  icon={<Activity />} 
                  label="TTS" 
                  state={pipelineStages.tts}
                  timing={completedTimings?.tts}
                />
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 z-10 mt-4">
        <GlassCard className="flex min-h-[200px] flex-col gap-4 group">
          <div className="flex items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-small font-medium text-text-muted uppercase tracking-wider">Recognized Speech</h3>
              {result && (
                <Badge variant="outline" className="text-[10px]">
                  {result.detected_language} ({(result.confidence * 100).toFixed(0)}%)
                </Badge>
              )}
            </div>
            {result && !isProcessing && (
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleCopy(result.recognized_text, "original")} title="Copy">
                  {copiedOriginal ? <Check className="h-3 w-3 text-status-success" /> : <Copy className="h-3 w-3 text-text-muted" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => downloadText(result.recognized_text, "transcript.txt")} title="Download .txt">
                  <Download className="h-3 w-3 text-text-muted" />
                </Button>
              </div>
            )}
          </div>
          <div className="flex-1">
            {isProcessing ? (
              <div className="flex flex-col gap-4 opacity-50">
                <WaveformPlaceholder isAnimating className="h-12" />
                <p className="text-body text-text-muted text-center animate-pulse">
                  {isRecording ? "Listening..." : "Processing audio..."}
                </p>
              </div>
            ) : result ? (
              <p className="text-section leading-relaxed text-text-base">
                {result.recognized_text}
              </p>
            ) : (
              <p className="text-body text-text-muted text-center mt-8 opacity-50 italic">
                Press Ctrl+R or the microphone to begin.
              </p>
            )}
          </div>
        </GlassCard>

        <GlassCard className="flex min-h-[200px] flex-col gap-4 relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-48 w-48 rounded-full bg-accent-muted blur-3xl" />

          <div className="relative flex items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-3">
              <h3 className="text-small font-medium text-accent-base uppercase tracking-wider">Translation</h3>
              {result && (
                <Badge variant="secondary" className="text-[10px] text-accent-base bg-accent-muted">{targetLang}</Badge>
              )}
            </div>
            {result && !isProcessing && (
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleCopy(result.translated_text, "translation")} title="Copy">
                  {copiedTranslation ? <Check className="h-3 w-3 text-status-success" /> : <Copy className="h-3 w-3 text-text-muted" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => downloadText(result.translated_text, "translation.txt")} title="Download .txt">
                  <Download className="h-3 w-3 text-text-muted" />
                </Button>
              </div>
            )}
          </div>
          <div className="relative flex-1">
            {isProcessing ? (
              <div className="h-full flex items-center justify-center">
                <p className="text-small text-text-muted italic animate-pulse">Waiting for speech...</p>
              </div>
            ) : result ? (
              <div className="flex flex-col justify-between h-full">
                <p className="text-section leading-relaxed text-text-base font-medium">
                  {result.translated_text}
                </p>

                <div className="mt-8 flex items-center gap-4">
                  <div className="flex-1">
                    <AudioPlayer audioUrl={audioUrl} autoPlay={settings.autoPlayAudio} />
                  </div>
                  <Button variant="secondary" size="icon" className="rounded-full shrink-0" asChild title="Download Audio">
                    <a href={audioUrl} download>
                      <Download className="h-4 w-4 text-text-muted" />
                    </a>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <p className="text-body text-text-muted opacity-50 italic">Translation will appear here.</p>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

/* ── Pipeline Visualization Components ─────────────────────── */

function PipelineNode({ icon, label, state, timing }: { 
  icon: React.ReactNode; 
  label: string; 
  state: StageState;
  timing?: number | null;
}) {
  return (
    <div className="flex flex-col items-center gap-2 z-10">
      <motion.div 
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-[var(--radius-medium)] transition-colors duration-500",
          state === "idle" && "bg-bg-primary text-text-muted border border-border-subtle",
          state === "active" && "bg-accent-muted text-accent-base shadow-glow border border-accent-base/30",
          state === "processing" && "bg-status-warning/20 text-status-warning border border-status-warning/30",
          state === "success" && "bg-status-success/20 text-status-success border border-status-success/30"
        )}
        animate={
          state === "processing" 
            ? { scale: [1, 1.08, 1], boxShadow: ["0 0 0px transparent", "0 0 20px var(--color-status-warning-muted)", "0 0 0px transparent"] } 
            : state === "success"
            ? { scale: [1.1, 1] }
            : {}
        }
        transition={
          state === "processing" 
            ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
            : { duration: 0.3 }
        }
      >
        <div className="[&>svg]:size-5">
          {icon}
        </div>
      </motion.div>
      <span className={cn(
        "text-caption font-medium",
        state === "idle" ? "text-text-muted" : "text-text-base"
      )}>{label}</span>
      {timing !== undefined && timing !== null && state === "success" && (
        <motion.span 
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[10px] font-mono text-status-success"
        >
          {timing.toFixed(2)}s
        </motion.span>
      )}
    </div>
  );
}

function PipelineEdge({ active }: { active: boolean }) {
  return (
    <div className="relative flex-1 mx-[-4px] md:mx-2 h-[2px] bg-border-subtle overflow-hidden">
      {active && (
        <motion.div 
          className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-accent-base to-transparent"
          animate={{ left: ["-100%", "200%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  );
}
