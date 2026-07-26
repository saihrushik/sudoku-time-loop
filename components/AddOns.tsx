"use client";

import { motion } from "framer-motion";
import type { AddOn } from "@/lib/types";

function format(n: number) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function AddOns({ addOns }: { addOns?: AddOn[] }) {
  if (!addOns || addOns.length === 0) return null;

  return (
    <div>
      <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-300/80">
        Make it yours
      </h4>
      <ul className="space-y-1">
        {addOns.map((a, i) => (
          <motion.li
            key={a.name}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between gap-4 rounded-xl border border-cream-100/5 bg-cream-100/[0.03] px-4 py-2.5"
          >
            <span className="flex items-center gap-2.5 text-sm text-cream-100/85">
              <span className="text-gold-400/70">+</span>
              {a.name}
            </span>
            <span className="font-display text-sm font-medium text-cream-100/70">
              ${format(a.price)}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
