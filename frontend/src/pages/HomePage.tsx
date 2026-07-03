import * as React from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { 
  Settings, 
  ArrowRight, 
  Languages, 
  ChevronDown, 
  Download,
  History,
  Info,
  Mic,
  Activity,
  Cpu
} from "lucide-react";

import { cn } from "#lib/utils.ts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { 
  PageContainer, 
  Section, 
  StatusIndicator, 
  GlassCard,
  FeatureCard,
  StatusCard,
  ModelStatusChip,
  MicrophoneButton,
  WaveformPlaceholder,
  AudioPlayer,
} from "@/components/shared";
import { slideUp } from "@/utils";
import { api, BASE_URL } from "@/services";

/**
 * Landing page & Flagship Translation Workspace.
 * Integrated with FastAPI backend.
 */
export default function HomePage() {
  const [sourceLang, setSourceLang] = React.useState("English");
  const [targetLang, setTargetLang] = React.useState("Hindi");

  // Queries
  const { data: healthData, isError: isHealthError } = useQuery({
    queryKey: ["health"],
    queryFn: api.getHealth,
    refetchInterval: 10000,
  });

  const { data: languagesData } = useQuery({
    queryKey: ["languages"],
    queryFn: api.getLanguages,
  });

  const supportedLanguages = languagesData ? Object.keys(languagesData) : ["English", "Hindi"];

  // Mutations
  const recordMutation = useMutation({
    mutationFn: api.recordAudio,
    onError: (error) => toast.error(error.message || "Recording failed"),
  });

  const translateMutation = useMutation({
    mutationFn: () => api.translateAudio(sourceLang, targetLang, "manual"),
    onSuccess: () => toast.success("Translation complete"),
    onError: (error) => toast.error(error.message || "Translation failed"),
  });

  const handleMicClick = async () => {
    if (recordMutation.isPending || translateMutation.isPending) return;
    try {
      await recordMutation.mutateAsync();
      await translateMutation.mutateAsync();
    } catch (e) {
      // Handled by onError in mutations
    }
  };

  const isRecording = recordMutation.isPending;
  const isTranslating = translateMutation.isPending;
  const isProcessing = isRecording || isTranslating;
  const result = translateMutation.data;

  // Extract filename to use with the /audio endpoint
  const audioFilename = result?.generated_audio_path?.split(/[\\/]/).pop();
  const audioUrl = audioFilename ? `${BASE_URL}/audio/${audioFilename}` : undefined;

  // Pipeline states
  const getStageState = () => {
    if (isTranslating) return "processing";
    if (result) return "success";
    return "idle";
  };

  return (
    <PageContainer maxWidth="xl" className="pb-24">
      {/* ── Top Navigation ── */}
      <motion.header 
        className="flex items-center justify-between py-6"
        {...slideUp}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-medium)] bg-accent-muted shadow-glow">
            <Languages className="h-5 w-5 text-accent-base" />
          </div>
          <div>
            <h1 className="text-card-title font-semibold text-text-base leading-none">OfflineLingo</h1>
            <div className="mt-1 flex items-center gap-2">
              <StatusIndicator 
                status={isHealthError ? "error" : healthData ? "success" : "warning"} 
                pulse={!isHealthError && !!healthData} 
              />
              <span className="text-caption text-text-muted">
                {isHealthError ? "Backend Offline" : healthData ? "Engine Ready" : "Connecting..."}
              </span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings className="h-5 w-5" />
        </Button>
      </motion.header>

      {/* ── Hero Section ── */}
      <Section className="mt-12 mb-16 text-center">
        <h2 className="text-display text-gradient mb-6 font-bold tracking-tight">
          Uncompromised Translation. <br /> Zero Latency.
        </h2>
        <p className="mx-auto max-w-2xl text-section text-text-muted">
          Translate speech across Indian languages entirely offline. 
          Powered by edge-optimized AI models running directly on your hardware.
        </p>
        
        {/* Visual Model Pipeline */}
        <div className="mt-12 flex items-center justify-center gap-4 text-text-muted">
          <Badge variant="secondary" className="px-4 py-1.5 text-sm">Faster-Whisper</Badge>
          <ArrowRight className="h-4 w-4 opacity-50" />
          <Badge variant="secondary" className="px-4 py-1.5 text-sm">Meta NLLB</Badge>
          <ArrowRight className="h-4 w-4 opacity-50" />
          <Badge variant="secondary" className="px-4 py-1.5 text-sm">Meta MMS-TTS</Badge>
        </div>
      </Section>

      {/* ── Translation Workspace ── */}
      <Section>
        <div className="premium-panel flex flex-col items-center gap-8 rounded-[var(--radius-xlarge)] p-8 md:p-12">
          
          {/* Language Selectors */}
          <div className="flex items-center gap-4 rounded-full bg-bg-primary/50 p-2 shadow-inner ring-1 ring-border-subtle">
            <div className="relative">
              <select 
                disabled={isProcessing}
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
                className="appearance-none bg-transparent pl-6 pr-10 py-2 outline-none text-sm font-medium hover:text-accent-base disabled:opacity-50 cursor-pointer"
              >
                {supportedLanguages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />
            </div>
            
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-bg-glass shadow-soft shrink-0">
              <ArrowRight className="h-4 w-4 text-accent-base" />
            </div>
            
            <div className="relative">
              <select 
                disabled={isProcessing}
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
                className="appearance-none bg-transparent pl-6 pr-10 py-2 outline-none text-sm font-medium hover:text-accent-base disabled:opacity-50 cursor-pointer"
              >
                {supportedLanguages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50 pointer-events-none" />
            </div>
          </div>

          {/* Microphone */}
          <div className="my-8">
            <MicrophoneButton 
              isRecording={isRecording} 
              onToggle={handleMicClick}
              disabled={isTranslating}
            />
            {isRecording && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 font-mono text-text-muted text-center"
              >
                Recording...
              </motion.div>
            )}
            {isTranslating && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 font-mono text-accent-base text-center animate-pulse"
              >
                Translating...
              </motion.div>
            )}
          </div>

          {/* Translation Results Grid */}
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
            
            {/* Transcript Card */}
            <GlassCard className="flex min-h-[200px] flex-col gap-4">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <h3 className="text-small font-medium text-text-muted uppercase tracking-wider">Recognized Speech</h3>
                {result && (
                  <Badge variant="outline" className="text-[10px]">
                    {result.detected_language} ({(result.confidence * 100).toFixed(0)}%)
                  </Badge>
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
                    Press the microphone to begin.
                  </p>
                )}
              </div>
            </GlassCard>

            {/* Translation Card */}
            <GlassCard className="flex min-h-[200px] flex-col gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-16 -mt-16 h-48 w-48 rounded-full bg-accent-muted blur-3xl" />
              
              <div className="relative flex items-center justify-between border-b border-border-subtle pb-4">
                <h3 className="text-small font-medium text-accent-base uppercase tracking-wider">Translation</h3>
                {result && (
                  <Badge variant="secondary" className="text-[10px] text-accent-base bg-accent-muted">{targetLang}</Badge>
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
                        <AudioPlayer audioUrl={audioUrl} />
                      </div>
                      <Button variant="secondary" size="icon" className="rounded-full shrink-0" asChild>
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
      </Section>

      <Separator className="my-12 opacity-50" />

      {/* ── System Status & Live Pipeline ── */}
      <Section title="System Architecture">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          
          {/* Status Panel */}
          <div className="flex flex-col gap-4 lg:col-span-1">
            <StatusCard 
              label="Inference Device" 
              value={
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5 text-accent-base" /> 
                  {healthData?.device || "Connecting..."}
                </div>
              } 
              status={healthData ? "success" : "warning"} 
            />
            <GlassCard className="flex flex-col gap-4 p-5">
              <h3 className="text-small font-medium text-text-subtle uppercase">Memory Resident Models</h3>
              <div className="flex flex-wrap gap-2">
                <ModelStatusChip 
                  modelName="Whisper v3" 
                  isLoaded={healthData?.loaded_models?.includes("faster-whisper") || false} 
                />
                <ModelStatusChip 
                  modelName="NLLB-200" 
                  isLoaded={healthData?.loaded_models?.includes("nllb") || false} 
                />
                <ModelStatusChip 
                  modelName="MMS-TTS" 
                  isLoaded={healthData?.loaded_models?.includes("mms-tts") || false} 
                />
              </div>
            </GlassCard>
            {result && (
              <StatusCard 
                label="Last Processing Time"
                value={`${result.processing_time.toFixed(2)}s total`}
                status="info"
              />
            )}
          </div>

          {/* Live Pipeline Visualization */}
          <GlassCard className="flex flex-col justify-center p-8 lg:col-span-2 relative overflow-hidden">
            <h3 className="text-small font-medium text-text-subtle uppercase absolute top-5 left-5">Live Pipeline</h3>
            
            <div className="mt-6 flex items-center justify-between px-4">
              
              <PipelineNode 
                icon={<Mic />} 
                label="Input" 
                state={isRecording ? "active" : isTranslating ? "success" : result ? "success" : "idle"} 
              />
              <PipelineEdge active={isRecording || isTranslating} />
              
              <PipelineNode 
                icon={<Activity />} 
                label="STT" 
                state={getStageState()} 
              />
              <PipelineEdge active={isTranslating} />
              
              <PipelineNode 
                icon={<Languages />} 
                label="Translate" 
                state={getStageState()} 
              />
              <PipelineEdge active={isTranslating} />
              
              <PipelineNode 
                icon={<Activity />} 
                label="TTS" 
                state={getStageState()} 
              />
            </div>
            
            {result?.stage_timings && !isProcessing && (
              <div className="absolute bottom-4 right-6 flex gap-4 text-[10px] text-text-muted font-mono">
                <span>STT: {result.stage_timings.stt}s</span>
                <span>MT: {result.stage_timings.translation}s</span>
                <span>TTS: {result.stage_timings.tts}s</span>
              </div>
            )}
          </GlassCard>

        </div>
      </Section>

      {/* ── Quick Actions ── */}
      <Section title="Explore" className="mt-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard 
            hoverable
            icon={<History />}
            title="History"
            description="Review and export past translations."
          />
          <FeatureCard 
            hoverable
            icon={<Settings />}
            title="Settings"
            description="Configure models, VRAM, and quality."
          />
          <FeatureCard 
            hoverable
            icon={<Languages />}
            title="Language Packs"
            description="Download new Indian languages."
          />
          <FeatureCard 
            hoverable
            icon={<Info />}
            title="About"
            description="OfflineLingo architecture and credits."
          />
        </div>
      </Section>
    </PageContainer>
  );
}

/* ── Local Helper Components for Pipeline ── */

function PipelineNode({ icon, label, state }: { icon: React.ReactNode, label: string, state: "idle" | "active" | "processing" | "success" }) {
  return (
    <div className="flex flex-col items-center gap-3 z-10">
      <motion.div 
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-[var(--radius-medium)] transition-colors duration-500",
          state === "idle" && "bg-bg-primary text-text-muted border border-border-subtle",
          state === "active" && "bg-accent-muted text-accent-base shadow-glow border border-accent-base/30",
          state === "processing" && "bg-status-warning/20 text-status-warning border border-status-warning/30",
          state === "success" && "bg-status-success/20 text-status-success border border-status-success/30 shadow-[0_0_15px_var(--color-status-success)]"
        )}
        animate={
          state === "processing" 
            ? { scale: [1, 1.05, 1], boxShadow: ["0 0 0px transparent", "0 0 20px var(--color-status-warning-muted)", "0 0 0px transparent"] } 
            : {}
        }
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="[&>svg]:size-6">
          {icon}
        </div>
      </motion.div>
      <span className={cn(
        "text-caption font-medium",
        state === "idle" ? "text-text-muted" : "text-text-base"
      )}>{label}</span>
    </div>
  )
}

function PipelineEdge({ active }: { active: boolean }) {
  return (
    <div className="relative flex-1 mx-[-10px] h-[2px] bg-border-subtle overflow-hidden">
      {active && (
        <motion.div 
          className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-accent-base to-transparent"
          animate={{ left: ["-100%", "200%"] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      )}
    </div>
  )
}
