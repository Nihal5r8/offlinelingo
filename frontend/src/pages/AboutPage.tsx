import { motion } from "framer-motion";
import { pageTransition, easeOutExpo } from "@/utils";

/**
 * About page — project information and credits.
 *
 * Will contain: project description, tech stack overview,
 * supported languages table, and acknowledgements.
 */
export default function AboutPage() {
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
          <h1 className="text-3xl font-semibold text-text-primary">About</h1>
          <p className="mt-2 text-text-secondary">
            OfflineLingo — by Nihal Yerra
          </p>
        </div>
      </div>
    </motion.div>
  );
}
