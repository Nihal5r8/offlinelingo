import { ArrowLeft, Code, Cpu, Database, Activity, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router-dom";

import { ROUTES } from "@/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageContainer, PageHeader, Section, GlassCard } from "@/components/shared";

export default function AboutPage() {
  return (
    <PageContainer maxWidth="md" className="pb-24">
      <div className="py-6 mb-8 flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild className="-ml-4 text-text-muted hover:text-text-base">
          <Link to={ROUTES.HOME}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Translator
          </Link>
        </Button>
      </div>

      <PageHeader 
        title="About OfflineLingo" 
        description="A research-grade offline translation engine designed for uncompromising privacy and zero-latency performance."
      />

      <Section className="mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-8 flex flex-col gap-4">
            <ShieldCheck className="h-8 w-8 text-status-success mb-2" />
            <h3 className="text-lg font-semibold text-text-base">Absolute Privacy</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Every stage of the pipeline runs locally on your hardware. Audio data and translated text never leave your machine, ensuring complete data sovereignty and compliance.
            </p>
          </GlassCard>
          <GlassCard className="p-8 flex flex-col gap-4">
            <Zap className="h-8 w-8 text-accent-base mb-2" />
            <h3 className="text-lg font-semibold text-text-base">Edge Optimized</h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Utilizing quantized models (CT2) and PyTorch CUDA acceleration to deliver near real-time translation across complex morphological language families.
            </p>
          </GlassCard>
        </div>
      </Section>

      <Section title="Architecture" className="mt-16">
        <GlassCard className="p-8 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent-muted/50 blur-3xl" />
          
          <div className="flex flex-col gap-8 relative z-10">
            {/* STT */}
            <div className="flex items-start gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-primary border border-border-subtle text-text-base shadow-soft">
                <Activity className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-text-base flex items-center gap-3">
                  Speech Recognition
                  <Badge variant="outline" className="text-[10px]">Faster-Whisper Large v3</Badge>
                </h4>
                <p className="text-sm text-text-muted mt-2">Transcribes raw audio into text with superhuman accuracy across 99+ languages using CTranslate2 optimization.</p>
              </div>
            </div>

            <div className="ml-5 h-8 w-px bg-border-subtle" />

            {/* Translation */}
            <div className="flex items-start gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-muted border border-accent-base/30 text-accent-base shadow-glow">
                <Database className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-text-base flex items-center gap-3">
                  Machine Translation
                  <Badge variant="secondary" className="bg-accent-muted text-accent-base text-[10px]">Meta NLLB-200</Badge>
                </h4>
                <p className="text-sm text-text-muted mt-2">No Language Left Behind (NLLB) distilled 600M model translates the transcribed text directly to the target Indian language.</p>
              </div>
            </div>

            <div className="ml-5 h-8 w-px bg-border-subtle" />

            {/* TTS */}
            <div className="flex items-start gap-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-bg-primary border border-border-subtle text-text-base shadow-soft">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-text-base flex items-center gap-3">
                  Speech Synthesis
                  <Badge variant="outline" className="text-[10px]">Meta MMS-TTS</Badge>
                </h4>
                <p className="text-sm text-text-muted mt-2">Massively Multilingual Speech (MMS) synthesizes natural sounding audio from the translated text payload.</p>
              </div>
            </div>
          </div>
        </GlassCard>
      </Section>

      <Section title="Technology Stack" className="mt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["FastAPI", "React", "PyTorch", "TypeScript", "TailwindCSS", "Framer Motion", "TanStack Query", "Vite"].map(tech => (
            <div key={tech} className="flex items-center justify-center p-4 rounded-lg bg-bg-primary/50 border border-border-subtle text-sm text-text-muted font-medium hover:text-text-base transition-colors">
              {tech}
            </div>
          ))}
        </div>
      </Section>

      <div className="mt-16 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Badge variant="secondary">Version 1.0.0</Badge>
          <span className="text-xs text-text-muted">Built for Windows CUDA</span>
        </div>
        <Button variant="secondary" size="sm" asChild>
          <a href="https://github.com/Nihal5r8/offlinelingo" target="_blank" rel="noreferrer">
            <Code className="mr-2 h-4 w-4" />
            View Repository
          </a>
        </Button>
      </div>

    </PageContainer>
  );
}
