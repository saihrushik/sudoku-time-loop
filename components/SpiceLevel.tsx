import type { SpiceLevel as Level } from "@/lib/types";

const LABELS: Record<Level, string> = {
  0: "No heat",
  1: "Mild",
  2: "Medium",
  3: "Spicy",
};

export function SpiceLevel({
  level,
  showLabel = true,
}: {
  level?: Level;
  showLabel?: boolean;
}) {
  if (level === undefined) return null;

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="flex items-center gap-0.5" aria-hidden>
        {[1, 2, 3].map((i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className={`h-3.5 w-3.5 ${
              i <= level ? "text-chilli" : "text-cream-100/15"
            } fill-current`}
          >
            <path d="M15.5 3.5c1.6 1.3 1 3.4.4 4.6 2.3 1.2 3.6 3.7 3.6 6.4 0 3.6-3 6.5-7.5 6.5-4 0-8-2.4-8-5 0-.7.6-1 .9-.4.6 1 1.7 1.4 2.6 1.4-1-1.2-1.5-2.7-1.5-4.4 0-3.6 2.7-6.6 6.4-7.3-.2-1 .1-2 .9-2.6.7-.5 1.7-.4 2.2.2z" />
          </svg>
        ))}
      </span>
      {showLabel && (
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-cream-100/50">
          {LABELS[level]}
        </span>
      )}
    </span>
  );
}
