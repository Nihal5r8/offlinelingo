import { motion } from "framer-motion";
import { pageTransition, easeOutExpo } from "@/utils";

/**
 * Settings page — application configuration.
 *
 * Will contain: model selection, device preferences (CPU/GPU),
 * recording duration, audio quality, and language defaults.
 */
export default function SettingsPage() {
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
          <h1 className="text-3xl font-semibold text-text-primary">Settings</h1>
          <p className="mt-2 text-text-secondary">
            Configure models and preferences
          </p>
        </div>
      </div>
    </motion.div>
  );
}
