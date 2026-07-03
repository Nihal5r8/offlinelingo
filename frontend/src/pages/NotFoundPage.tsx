import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { pageTransition, easeOutExpo, ROUTES } from "@/utils";

/**
 * 404 — Not Found page.
 */
export default function NotFoundPage() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={easeOutExpo}
      className="flex flex-1 items-center justify-center"
    >
      <div className="text-center">
        <p className="text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-4 text-xl font-semibold text-text-primary">
          Page not found
        </h1>
        <p className="mt-2 text-text-secondary">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to={ROUTES.HOME}
          className="mt-6 inline-block text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors"
        >
          ← Back to home
        </Link>
      </div>
    </motion.div>
  );
}
