"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Category } from "@/lib/types";

/**
 * Horizontally-scrollable pill navigation with a shared-layout glow that
 * slides beneath the active category. Auto-centres the active pill.
 */
export function CategoryNav({
  categories,
  activeId,
  onSelect,
  layoutId = "category-pill",
}: {
  categories: Pick<Category, "id" | "name">[];
  activeId: string;
  onSelect: (id: string) => void;
  layoutId?: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const el = pillRefs.current[activeId];
    const scroller = scrollerRef.current;
    if (el && scroller) {
      const elCenter = el.offsetLeft + el.offsetWidth / 2;
      scroller.scrollTo({
        left: elCenter - scroller.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  return (
    <div
      ref={scrollerRef}
      className="no-scrollbar flex gap-2 overflow-x-auto scroll-smooth px-4 py-1"
    >
      {categories.map((c) => {
        const active = c.id === activeId;
        return (
          <button
            key={c.id}
            ref={(node) => {
              pillRefs.current[c.id] = node;
            }}
            onClick={() => onSelect(c.id)}
            className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
              active ? "text-espresso-900" : "text-cream-100/60 hover:text-cream-100"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-gold-gradient shadow-glow"
              />
            )}
            <span className="relative z-10">{c.name}</span>
          </button>
        );
      })}
    </div>
  );
}
