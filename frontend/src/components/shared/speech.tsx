import * as React from "react"
import { motion, AnimatePresence, type HTMLMotionProps } from "framer-motion"
import { Mic, Square, Play, Pause } from "lucide-react"
import { cn } from "#lib/utils.ts"
import { buttonPress } from "@/utils/animations"

/* ── Microphone Button ─────────────────────────────────────── */

export interface MicrophoneButtonProps extends Omit<HTMLMotionProps<"button">, "onDrag"> {
  isRecording: boolean
  onToggle: () => void
}

export const MicrophoneButton = React.forwardRef<HTMLButtonElement, MicrophoneButtonProps>(
  ({ isRecording, onToggle, className, ...props }, ref) => {
    return (
      <div className="relative flex items-center justify-center">
        {/* Pulsing ring when recording */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-status-error"
            />
          )}
        </AnimatePresence>

        <motion.button
          ref={ref}
          onClick={onToggle}
          className={cn(
            "relative z-10 flex h-20 w-20 items-center justify-center rounded-full shadow-medium transition-colors focus-ring",
            isRecording 
              ? "bg-status-error text-[oklch(0.12_0.01_260)] hover:bg-status-error/90" 
              : "bg-accent-base text-bg-primary hover:bg-accent-hover shadow-glow",
            className
          )}
          {...buttonPress}
          {...props}
        >
          {isRecording ? <Square className="h-8 w-8 fill-current" /> : <Mic className="h-8 w-8" />}
        </motion.button>
      </div>
    )
  }
)
MicrophoneButton.displayName = "MicrophoneButton"

/* ── Waveform Placeholder ──────────────────────────────────── */

export const WaveformPlaceholder = ({ className, isAnimating = false }: { className?: string; isAnimating?: boolean }) => {
  // Generate 24 static bars for the placeholder
  const bars = Array.from({ length: 32 })
  
  return (
    <div className={cn("flex h-12 w-full items-center justify-center gap-1", className)}>
      {bars.map((_, i) => {
        // Pseudo-random heights that look like speech
        const height = 20 + Math.abs(Math.sin(i * 0.5) * 60) + (i % 3 === 0 ? 20 : 0)
        
        return (
          <motion.div
            key={i}
            className="w-1.5 rounded-full bg-accent-base opacity-80"
            animate={{
              height: isAnimating ? [`${height}%`, `${Math.max(10, height - 30)}%`, `${height}%`] : `${height}%`,
            }}
            transition={{
              duration: 1.5,
              repeat: isAnimating ? Infinity : 0,
              delay: i * 0.05,
              ease: "easeInOut"
            }}
            style={{ height: `${height}%` }}
          />
        )
      })}
    </div>
  )
}

import { toast } from "sonner";

/* ── Audio Player ──────────────────────────────── */

export const AudioPlayer = ({ audioUrl, className, autoPlay = false }: { audioUrl?: string; className?: string; autoPlay?: boolean }) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    if (!audioUrl || !audioRef.current) return;
    // Explicitly call .load() so the browser fetches the new source.
    // Without this, changing the query-string on the same filename may
    // not trigger a re-fetch on all browsers.
    audioRef.current.load();
    setIsPlaying(false);

    if (autoPlay) {
      audioRef.current.play().catch(e => {
        console.error("Audio auto-play failed", e);
        toast.error("Auto-play blocked", {
          description: "Browser policy may block auto-play. Click play to listen."
        });
        setIsPlaying(false);
      });
    }
  }, [audioUrl, autoPlay]);

  const togglePlay = () => {
    if (!audioRef.current || !audioUrl) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => {
        console.error("Audio play failed", e);
        toast.error("Audio unavailable", {
          description: "This audio file is no longer on the server."
        });
        setIsPlaying(false);
      });
    }
  };

  return (
    <div className={cn("flex items-center gap-4 rounded-[var(--radius-full)] premium-glass p-2 pr-6", className, !audioUrl && "opacity-50 pointer-events-none")}>
      <motion.button
        onClick={togglePlay}
        disabled={!audioUrl}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-primary text-text-base hover:bg-bg-glass-hover focus-ring disabled:opacity-50"
        {...buttonPress}
      >
        {isPlaying ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 ml-0.5 fill-current" />}
      </motion.button>
      
      <div className="flex-1">
        <WaveformPlaceholder isAnimating={isPlaying} className="h-8" />
      </div>
      
      {audioUrl && (
        <audio 
          key={audioUrl}
          ref={audioRef} 
          src={audioUrl} 
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="hidden"
        />
      )}
    </div>
  )
}
