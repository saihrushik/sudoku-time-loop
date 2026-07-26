import type { Tag } from "@/lib/types";

type TagMeta = {
  label: string;
  short: string;
  className: string;
  dot: string;
};

export const TAG_META: Record<Tag, TagMeta> = {
  veg: {
    label: "Vegetarian",
    short: "Veg",
    className: "text-leaf-400 border-leaf-400/40 bg-leaf-400/10",
    dot: "bg-leaf-400",
  },
  vegan: {
    label: "Vegan",
    short: "Vegan",
    className: "text-emerald-300 border-emerald-300/40 bg-emerald-300/10",
    dot: "bg-emerald-300",
  },
  jain: {
    label: "Jain",
    short: "Jain",
    className: "text-amber-200 border-amber-200/40 bg-amber-200/10",
    dot: "bg-amber-200",
  },
  bestseller: {
    label: "Best Seller",
    short: "Best Seller",
    className: "text-gold-200 border-gold-300/50 bg-gold-400/15",
    dot: "bg-gold-300",
  },
  chef: {
    label: "Chef's Pick",
    short: "Chef's Pick",
    className: "text-cream-50 border-cream-100/30 bg-cream-100/10",
    dot: "bg-cream-100",
  },
};

/** A tiny circular veg/vegan indicator, FSSAI-style square with a dot. */
export function VegMark({ tag }: { tag: "veg" | "vegan" }) {
  const color = tag === "vegan" ? "border-emerald-400" : "border-leaf-400";
  const dot = tag === "vegan" ? "bg-emerald-400" : "bg-leaf-400";
  return (
    <span
      aria-label={tag === "vegan" ? "Vegan" : "Vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[4px] border ${color}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
    </span>
  );
}

export function Badge({ tag }: { tag: Tag }) {
  const meta = TAG_META[tag];
  const isSignature = tag === "bestseller" || tag === "chef";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${meta.className}`}
    >
      {isSignature && (
        <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current" aria-hidden>
          <path d="M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 21l1.4-6.8L2.2 9.6l6.9-.7L12 2z" />
        </svg>
      )}
      {meta.short}
    </span>
  );
}

/**
 * Tag row. `variant="marks"` shows only the compact veg/vegan square + signature
 * chips (used on cards). `variant="full"` shows every tag as a labelled badge.
 */
export function Tags({
  tags,
  variant = "marks",
}: {
  tags: Tag[];
  variant?: "marks" | "full";
}) {
  if (!tags.length) return null;

  if (variant === "full") {
    // Order: dietary first, then accolades
    const order: Tag[] = ["veg", "vegan", "jain", "bestseller", "chef"];
    const sorted = [...tags].sort(
      (a, b) => order.indexOf(a) - order.indexOf(b)
    );
    return (
      <div className="flex flex-wrap gap-2">
        {sorted.map((t) => (
          <Badge key={t} tag={t} />
        ))}
      </div>
    );
  }

  const dietary = tags.find((t) => t === "vegan") ?? tags.find((t) => t === "veg");
  const accolades = tags.filter((t) => t === "bestseller" || t === "chef");

  return (
    <div className="flex items-center gap-2">
      {dietary && <VegMark tag={dietary as "veg" | "vegan"} />}
      {accolades.map((t) => (
        <Badge key={t} tag={t} />
      ))}
    </div>
  );
}
