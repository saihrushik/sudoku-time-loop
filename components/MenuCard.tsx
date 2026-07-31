"use client";

import { motion } from "framer-motion";
import type { MenuItem } from "@/lib/types";
import { Price } from "./Price";

/**
 * A premium food card.
 *  - Long names wrap gracefully; empty descriptions collapse without a gap.
 *  - Multi-price items render every variant.
 */
export function MenuCard({
  item,
  onOpen,
  index = 0,
}: {
  item: MenuItem;
  onOpen: (item: MenuItem) => void;
  index?: number;
}) {
  const hasAddOns = !!item.addOns?.length;

  return (
    <motion.button
      layout
      onClick={() => onOpen(item)}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index * 0.04, 0.3),
      }}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-cream-100/[0.07] bg-espresso-800/45 text-left shadow-card transition-shadow duration-500 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
    >
      {/* soft top glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-gradient-to-b from-gold-400/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex flex-1 flex-col p-6">
        {/* name */}
        <h3 className="font-display text-xl font-semibold leading-[1.15] tracking-tight text-cream-50">
          {item.name}
        </h3>

        {/* description (collapses when empty) */}
        {item.description && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-cream-100/55">
            {item.description}
          </p>
        )}

        {/* spacer pushes footer down for equal-height cards */}
        <div className="flex-1" />

        {/* footer: price + affordances */}
        <div className="mt-6 flex items-end justify-between gap-3">
          <Price prices={item.prices} size="md" />

          <span className="flex items-center gap-2">
            {hasAddOns && (
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.12em] text-cream-100/35 sm:inline">
                Customisable
              </span>
            )}
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/25 bg-gold-400/10 text-gold-200 transition-all duration-300 group-hover:bg-gold-400/20 group-hover:translate-x-0.5">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </span>
        </div>
      </div>
    </motion.button>
  );
}
