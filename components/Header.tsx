"use client";

import Link from "next/link";
import { Logo } from "./Logo";

/**
 * Glass header. Shows the logo and an optional right-hand slot (search, etc).
 */
export function Header({ right }: { right?: React.ReactNode }) {
  return (
    <header className="glass sticky top-0 z-40 border-b border-cream-100/[0.06]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Dosa Spot home" className="shrink-0">
          <Logo />
        </Link>

        {right && <div className="flex items-center gap-3">{right}</div>}
      </div>
    </header>
  );
}
