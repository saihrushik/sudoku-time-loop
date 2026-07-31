"use client";

import { motion } from "framer-motion";

export function EmptyState({
  title = "Nothing here yet",
  message = "This section is being plated. Please check back soon.",
  onReset,
  resetLabel = "Clear search",
}: {
  title?: string;
  message?: string;
  onReset?: () => void;
  resetLabel?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center px-6 py-20 text-center"
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/20 bg-gold-400/5">
        <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold-400/70" fill="none">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M20 20l-3.2-3.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h3 className="font-display text-xl text-cream-50">{title}</h3>
      <p className="mt-2 max-w-xs text-sm text-cream-100/55">{message}</p>
      {onReset && (
        <button
          onClick={onReset}
          className="mt-6 rounded-full border border-gold-400/30 bg-gold-400/10 px-5 py-2 text-sm font-medium text-gold-200 transition hover:bg-gold-400/20"
        >
          {resetLabel}
        </button>
      )}
    </motion.div>
  );
}
