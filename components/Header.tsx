"use client";

import Link from "next/link";
import { Logo } from "./Logo";

/**
 * Glass header used across both menu versions. Shows the logo, an optional
 * link to switch layout versions, and an optional right-hand slot (search, etc).
 */
export function Header({
  right,
  switchHref,
  switchLabel,
}: {
  right?: React.ReactNode;
  switchHref?: string;
  switchLabel?: string;
}) {
  return (
    <header className="glass sticky top-0 z-40 border-b border-cream-100/[0.06]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Dosa Spot home" className="shrink-0">
          <Logo />
        </Link>

        <div className="flex items-center gap-3">
          {right}
          {switchHref && (
            <Link
              href={switchHref}
              className="hidden items-center gap-1.5 rounded-full border border-cream-100/10 px-3.5 py-2 text-xs font-medium text-cream-100/70 transition hover:border-gold-400/30 hover:text-gold-200 sm:inline-flex"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
                <path
                  d="M4 7h11m0 0l-3-3m3 3l-3 3M20 17H9m0 0l3-3m-3 3l3 3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {switchLabel}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
