import { motion } from "framer-motion";
import { pageTransition, easeOutExpo } from "@/utils";

/**
 * Landing page — the first impression of OfflineLingo.
 *
 * Will contain: hero section, feature highlights, supported languages,
 * and a CTA to start translating.
 */
export default function HomePage() {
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
          <h1 className="text-gradient text-5xl font-bold tracking-tight">
            OfflineLingo
          </h1>
          <p className="mt-4 text-text-secondary text-lg">
            Offline AI-powered speech translation
          </p>
        </div>
      </div>
    </motion.div>
  );
}
