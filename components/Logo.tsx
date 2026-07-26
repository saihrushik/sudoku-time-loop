/**
 * A refined monogram lockup for Dosa Spot. No external assets — a crisp
 * SVG "dosa & filter-coffee" mark that scales cleanly at any size.
 */
export function Logo({
  className = "",
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-gradient shadow-glow">
        <svg viewBox="0 0 32 32" className="h-5 w-5 text-espresso-900" aria-hidden>
          {/* dosa swirl — a griddled spiral seen from above */}
          <path
            d="M16 16
               C16 14.6 14.7 13.3 13 13.3
               C10.4 13.3 8.5 15.4 8.5 18
               C8.5 21.6 11.4 24.3 15.2 24.3
               C20 24.3 23.5 20.5 23.5 15.5
               C23.5 9.7 19 5.5 13.2 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="1.4" fill="currentColor" />
        </svg>
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-semibold tracking-wide text-cream-50">
            Dosa Spot
          </span>
          <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.28em] text-gold-300/70">
            Tiffin · Since Dawn
          </span>
        </span>
      )}
    </span>
  );
}
