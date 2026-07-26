"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Logo } from "@/components/Logo";
import { restaurant, menu, allItems } from "@/lib/menu";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Home() {
  const totalDishes = allItems.length;

  return (
    <main className="relative flex min-h-[100dvh] flex-col overflow-hidden">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-400/10 blur-[120px]"
      />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Logo />
        <span className="hidden text-xs font-medium uppercase tracking-[0.22em] text-cream-100/40 sm:block">
          Jersey City · NJ
        </span>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mb-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-300/70"
        >
          The Digital Menu
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.05 }}
          className="max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-tight text-cream-50 sm:text-7xl md:text-8xl"
        >
          South Indian tiffin, <span className="text-gradient-gold">crafted fresh.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.12 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/60"
        >
          {restaurant.note} Explore {totalDishes} dishes across {menu.length}{" "}
          categories — presented two beautiful ways.
        </motion.p>

        {/* version chooser */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          <ChooserCard
            href="/swipe"
            eyebrow="Version I"
            title="Side-Swipe Menu"
            description="Swipe through categories like a deck of premium cards. Built mobile-first, alive with motion."
            delay={0.2}
            accent
          />
          <ChooserCard
            href="/single"
            eyebrow="Version II"
            title="Single-Page Menu"
            description="Everything on one elegant page. Sticky nav, smooth scroll, category blocks with beautiful separators."
            delay={0.28}
          />
        </div>
      </section>

      <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 py-8">
        <div className="h-px w-full hairline" />
        <div className="mt-6 flex flex-col gap-2 text-sm text-cream-100/45 sm:flex-row sm:items-center sm:justify-between">
          <span>{restaurant.location}</span>
          <span className="flex items-center gap-4">
            <a className="transition hover:text-gold-200" href={`tel:${restaurant.phone}`}>
              {restaurant.phone}
            </a>
            <span className="text-cream-100/20">·</span>
            <span>{restaurant.website}</span>
          </span>
        </div>
      </footer>
    </main>
  );
}

function ChooserCard({
  href,
  eyebrow,
  title,
  description,
  delay,
  accent = false,
}: {
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  delay: number;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease, delay }}
    >
      <Link
        href={href}
        className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover ${
          accent
            ? "border-gold-400/25 bg-gradient-to-br from-espresso-700/70 to-espresso-900/70"
            : "border-cream-100/[0.08] bg-espresso-800/45"
        }`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-16 h-40 w-40 rounded-full bg-gold-400/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-300/70">
          {eyebrow}
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-cream-50">
          {title}
        </h2>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-cream-100/55">
          {description}
        </p>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-gold-200">
          View menu
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </Link>
    </motion.div>
  );
}
