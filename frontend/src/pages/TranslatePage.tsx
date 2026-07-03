import { motion } from "framer-motion";
import { pageTransition, easeOutExpo } from "@/utils";

/**
 * Translation page — the core feature of OfflineLingo.
 *
 * Will contain: language selector pair, record button,
 * pipeline stage indicator, transcript display, and audio playback.
 */
export default function TranslatePage() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={easeOutExpo}
      className="flex flex-1 flex-col"
    >
      <div className="flex flex-1 items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-text-primary">
            Translate
          </h1>
          <p className="mt-2 text-text-secondary">
            Speech translation pipeline
          </p>
        </div>
      </div>
    </motion.div>
  );
}
