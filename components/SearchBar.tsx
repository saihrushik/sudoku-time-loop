"use client";

import { motion, AnimatePresence } from "framer-motion";

export function SearchBar({
  value,
  onChange,
  placeholder = "Search dishes…",
  autoFocus = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <div className="relative flex items-center">
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute left-4 h-4 w-4 text-cream-100/40"
        fill="none"
      >
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M20 20l-3.2-3.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <input
        type="text"
        inputMode="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-cream-100/10 bg-cream-100/[0.04] py-2.5 pl-11 pr-10 text-sm text-cream-50 placeholder:text-cream-100/35 transition focus:border-gold-400/40 focus:bg-cream-100/[0.06] focus:outline-none"
      />
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="absolute right-3 flex h-6 w-6 items-center justify-center rounded-full bg-cream-100/10 text-cream-100/60 hover:bg-cream-100/20"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
