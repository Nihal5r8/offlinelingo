import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { 
  Settings, 
  ArrowRight, 
  Languages, 
  History, 
  Info, 
  Mic, 
  Cpu, 
  Shield, 
  Sparkles, 
  Zap
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { 
  PageContainer, 
  StatusIndicator, 
  GlassCard,
  ModelStatusChip,
  FeatureCard
} from "@/components/shared";
import { slideUp, ROUTES } from "@/utils";
import { api } from "@/services";

export default function HomePage() {
  const { data: healthData, isError: isHealthError } = useQuery({
    queryKey: ["health"],
    queryFn: api.getHealth,
    refetchInterval: 10000,
  });



  return (
    <PageContainer maxWidth="xl" className="pb-24">
      {/* ── Top Header Navigation ── */}
      <motion.header 
        className="flex items-center justify-between py-6 border-b border-border-subtle/50 mb-12"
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
        <Button variant="ghost" size="icon" className="rounded-full" asChild>
          <Link to={ROUTES.SETTINGS}>
            <Settings className="h-5 w-5" />
          </Link>
        </Button>
      </motion.header>

      {/* ── Hero Section ── */}
      <section className="text-center py-20 w-full max-w-4xl mx-auto flex flex-col items-center justify-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-muted border border-accent-base/10 text-accent-base text-caption font-semibold"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Next-Generation Edge Translation
        </motion.div>
        
        <motion.h2 
          className="text-display text-gradient tracking-tight w-full max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Private AI Translation. <br /> Runs Completely Offline.
        </motion.h2>

        <motion.p 
          className="text-section text-text-muted w-full max-w-2xl mx-auto font-normal leading-relaxed mt-2"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Translate speech and text securely with near-zero latency. All models run natively on your machine — no data ever leaves your device.
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row items-center gap-4 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button size="lg" className="rounded-full px-8 h-12 bg-accent-base hover:bg-accent-hover text-white shadow-glow border border-transparent font-medium" asChild>
            <Link to={ROUTES.TRANSLATE} className="flex items-center gap-2">
              Go to Translate <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </section>

      {/* ── Features Grid Section ── */}
      <section className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlassCard className="flex flex-col gap-4 p-8 border border-border-subtle/60 hover:shadow-medium transition-all duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-medium)] bg-accent-muted text-accent-base">
              <Shield className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-card-title font-semibold text-text-base">Offline Processing</h3>
              <p className="text-body text-text-muted leading-relaxed">
                100% on-device execution. Your private data is safe from cloud servers, ensuring compliance and confidentiality.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4 p-8 border border-border-subtle/60 hover:shadow-medium transition-all duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-medium)] bg-accent-muted text-accent-base">
              <Mic className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-card-title font-semibold text-text-base">Speech Recognition</h3>
              <p className="text-body text-text-muted leading-relaxed">
                Powered by edge-optimized Faster-Whisper models for highly accurate speech transcription in multilingual contexts.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex flex-col gap-4 p-8 border border-border-subtle/60 hover:shadow-medium transition-all duration-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-medium)] bg-accent-muted text-accent-base">
              <Zap className="h-6 w-6" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-card-title font-semibold text-text-base">Local AI Translation</h3>
              <p className="text-body text-text-muted leading-relaxed">
                Robust machine translation leveraging Meta's NLLB model, tuned specifically for rapid translation across Indian languages.
              </p>
            </div>
          </GlassCard>
        </div>
      </section>



      {/* ── System Overview Section ── */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2 text-center md:text-left">
            <h3 className="text-section font-semibold text-text-base">System Overview</h3>
            <p className="text-body text-text-muted">Direct status of local model instances and system memory:</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="flex flex-col gap-2 p-5 border border-border-subtle/50">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-text-subtle">Inference Device</span>
              <div className="flex items-center gap-2 mt-1">
                <Cpu className="h-5 w-5 text-accent-base shrink-0" />
                <span className="text-card-title font-semibold text-text-base truncate">
                  {healthData?.device || (isHealthError ? "N/A" : "Querying...")}
                </span>
              </div>
            </GlassCard>

            <GlassCard className="flex flex-col gap-2 p-5 border border-border-subtle/50 md:col-span-2">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-text-subtle">Loaded Memory Resident Models</span>
              <div className="flex flex-wrap gap-2 mt-2">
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
          </div>
        </div>
      </section>

      {/* ── Navigation Cards Grid ── */}
      <section className="py-16">
        <div className="flex flex-col gap-4 mb-8 text-center md:text-left">
          <h3 className="text-section font-semibold text-text-base">Explore Workspace</h3>
          <p className="text-body text-text-muted">Quick access to translation control panels, logs, and settings:</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to={ROUTES.TRANSLATE}>
            <FeatureCard 
              hoverable
              icon={<Mic />}
              title="Translate"
              description="Record audio and execute active local translation pipeline."
            />
          </Link>
          <Link to={ROUTES.HISTORY}>
            <FeatureCard 
              hoverable
              icon={<History />}
              title="History"
              description="Review translation history log and audit past entries."
            />
          </Link>
          <Link to={ROUTES.SETTINGS}>
            <FeatureCard 
              hoverable
              icon={<Settings />}
              title="Settings"
              description="Configure model endpoint servers and application preferences."
            />
          </Link>
          <Link to={ROUTES.ABOUT}>
            <FeatureCard 
              hoverable
              icon={<Info />}
              title="About"
              description="OfflineLingo edge application information and credits."
            />
          </Link>
        </div>
      </section>
    </PageContainer>
  );
}
