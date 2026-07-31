"use client";

import { motion } from "framer-motion";
import { forwardRef } from "react";
import type { Category, MenuItem } from "@/lib/types";
import { MenuCard } from "./MenuCard";
import { EmptyState } from "./EmptyState";

/** A section header: an elegant hairline flourish above the category name. */
function SectionHeader({ name }: { name: string }) {
  return (
    <div className="mb-10 flex flex-col items-center text-center">
      <span className="mb-6 h-px w-16 hairline" />
      <h2 className="font-display text-3xl font-semibold tracking-tight text-cream-50 sm:text-4xl md:text-5xl">
        {name}
      </h2>
    </div>
  );
}

/**
 * A full category section for the single-page layout: a header, a responsive
 * card grid, and a graceful empty state.
 */
export const CategoryBlock = forwardRef<
  HTMLElement,
  {
    category: Category;
    onOpen: (item: MenuItem) => void;
  }
>(function CategoryBlock({ category, onOpen }, ref) {
  return (
    <section ref={ref} id={category.id} className="scroll-mt-24 py-16 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <SectionHeader name={category.name} />
      </motion.div>

      {category.items.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {category.items.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  );
});
