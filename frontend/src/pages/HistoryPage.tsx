import { motion } from "framer-motion";
import { pageTransition, easeOutExpo } from "@/utils";

/**
 * History page — browse past translations.
 *
 * Will contain: searchable list of past translation entries,
 * playback controls, and export options.
 */
export default function HistoryPage() {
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
          <h1 className="text-3xl font-semibold text-text-primary">History</h1>
          <p className="mt-2 text-text-secondary">
            Past translations and recordings
          </p>
        </div>
      </div>
    </motion.div>
  );
}
