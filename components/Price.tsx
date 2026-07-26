import type { PriceVariant } from "@/lib/types";

function format(amount: number) {
  return amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Premium price tag. Handles a single price, or multiple variants
 * (e.g. 4 oz / 8 oz) laid out gracefully.
 */
export function Price({
  prices,
  size = "md",
}: {
  prices: PriceVariant[];
  size?: "sm" | "md" | "lg";
}) {
  const multiple = prices.length > 1;

  const sizing =
    size === "lg"
      ? "text-2xl"
      : size === "sm"
      ? "text-base"
      : "text-lg";

  if (multiple) {
    return (
      <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
        {prices.map((p, i) => (
          <div key={i} className="flex flex-col items-start leading-none">
            <span className="mb-1 text-[10px] font-medium uppercase tracking-[0.14em] text-cream-100/45">
              {p.label}
            </span>
            <span
              className={`font-display font-semibold text-gradient-gold ${
                size === "lg" ? "text-xl" : "text-base"
              }`}
            >
              <span className="text-[0.6em] align-super">$</span>
              {format(p.amount)}
            </span>
          </div>
        ))}
      </div>
    );
  }

  const p = prices[0];
  return (
    <span className="inline-flex items-baseline gap-1 leading-none">
      {p.label && (
        <span className="mr-1 text-[10px] font-medium uppercase tracking-[0.14em] text-cream-100/45">
          {p.label}
        </span>
      )}
      <span className={`font-display font-semibold text-gradient-gold ${sizing}`}>
        <span className="text-[0.6em] align-super">$</span>
        {format(p.amount)}
      </span>
    </span>
  );
}

/** Compact "from $x.xx" chip for dense layouts. */
export function PriceChip({ prices }: { prices: PriceVariant[] }) {
  const min = Math.min(...prices.map((p) => p.amount));
  const showFrom = prices.length > 1;
  return (
    <span className="inline-flex items-baseline gap-1 rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-1 font-display text-sm font-semibold text-gradient-gold">
      {showFrom && (
        <span className="text-[9px] font-sans uppercase not-italic tracking-[0.12em] text-cream-100/45">
          from
        </span>
      )}
      <span>
        <span className="text-[0.65em] align-super">$</span>
        {format(min)}
      </span>
    </span>
  );
}
