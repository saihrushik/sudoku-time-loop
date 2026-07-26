"use client";

import { motion } from "framer-motion";
import { forwardRef } from "react";
import type { Category, MenuItem } from "@/lib/types";
import { MenuCard } from "./MenuCard";
import { EmptyState } from "./EmptyState";

/** A section header with an elegant hairline separator + serif index number. */
function SectionHeader({
  index,
  name,
  tagline,
  count,
}: {
  index: number;
  name: string;
  tagline?: string;
  count: number;
}) {
  return (
    <div className="mb-10 flex flex-col items-center text-center">
      <div className="mb-5 flex items-center gap-4">
        <span className="h-px w-10 hairline" />
        <span className="font-display text-sm italic text-gold-300/70">
          {String(index).padStart(2, "0")}
        </span>
        <span className="h-px w-10 hairline" />
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-cream-50 sm:text-4xl md:text-5xl">
        {name}
      </h2>
      {tagline && (
        <p className="mt-3 max-w-md text-sm text-cream-100/50">{tagline}</p>
      )}
      <span className="mt-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-300/50">
        {count} {count === 1 ? "dish" : "dishes"}
      </span>
    </div>
  );
}

/**
 * A full category section for the single-page layout. Renders a header, a
 * responsive card grid, and a graceful empty state. Featured items (chef /
 * best-seller) are visually promoted.
 */
export const CategoryBlock = forwardRef<
  HTMLElement,
  {
    category: Category;
    index: number;
    onOpen: (item: MenuItem) => void;
  }
>(function CategoryBlock({ category, index, onOpen }, ref) {
  return (
    <section
      ref={ref}
      id={category.id}
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <SectionHeader
          index={index + 1}
          name={category.name}
          tagline={category.tagline}
          count={category.items.length}
        />
      </motion.div>

      {category.items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item, i) => (
            <MenuCard
              key={item.id}
              item={item}
              index={i}
              onOpen={onOpen}
              featured={item.tags.includes("chef") || item.tags.includes("bestseller")}
            />
          ))}
        </div>
      )}
    </section>
  );
});
