"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { MenuItem } from "@/lib/types";
import { Price } from "./Price";
import { Tags } from "./Tags";
import { SpiceLevel } from "./SpiceLevel";
import { AddOns } from "./AddOns";
import { restaurant } from "@/lib/menu";

export function ItemDetailModal({
  item,
  onClose,
}: {
  item: MenuItem | null;
  onClose: () => void;
}) {
  // Lock body scroll while open
  useEffect(() => {
    if (item) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [item]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-espresso-950/70 backdrop-blur-md"
          />

          {/* sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.name}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 700) onClose();
            }}
            className="glass-strong fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92vh] w-full max-w-2xl overflow-hidden rounded-t-[2rem] shadow-card-hover"
          >
            {/* grab handle */}
            <div className="flex justify-center pt-3">
              <span className="h-1.5 w-12 rounded-full bg-cream-100/20" />
            </div>

            <div className="max-h-[calc(92vh-2rem)] overflow-y-auto overscroll-contain px-6 pb-10 pt-4 no-scrollbar sm:px-8">
              {/* accent header band */}
              <div className="relative mb-6 overflow-hidden rounded-2xl border border-gold-400/15 bg-gradient-to-br from-espresso-700/60 to-espresso-900/60 p-6">
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-gold-400/10 blur-2xl"
                />
                <div className="relative">
                  <Tags tags={item.tags} variant="full" />
                  <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-cream-50 sm:text-4xl">
                    {item.name}
                  </h2>
                  {item.description && (
                    <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-cream-100/70">
                      {item.description}
                    </p>
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Price prices={item.prices} size="lg" />
                    {item.spiceLevel !== undefined && (
                      <SpiceLevel level={item.spiceLevel} />
                    )}
                  </div>
                </div>
              </div>

              {/* served with */}
              {item.servedWith && item.servedWith.length > 0 && (
                <div className="mb-6">
                  <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300/80">
                    Served with
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {item.servedWith.map((s) => (
                      <span
                        key={s}
                        className="inline-flex items-center gap-2 rounded-full border border-cream-100/10 bg-cream-100/[0.04] px-3.5 py-1.5 text-sm text-cream-100/80"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-leaf-400" />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* add-ons */}
              <div className="mb-6">
                <AddOns addOns={item.addOns} />
              </div>

              {/* footer note */}
              <p className="border-t border-cream-100/[0.07] pt-5 text-xs leading-relaxed text-cream-100/40">
                {restaurant.note} Prices in USD. Please inform us of any allergies —
                our kitchen handles nuts, dairy and gluten.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
