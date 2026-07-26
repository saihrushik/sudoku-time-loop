"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/Header";
import { CategoryNav } from "@/components/CategoryNav";
import { SearchBar } from "@/components/SearchBar";
import { MenuCard } from "@/components/MenuCard";
import { ItemDetailModal } from "@/components/ItemDetailModal";
import { SkeletonGrid } from "@/components/SkeletonCard";
import { EmptyState } from "@/components/EmptyState";
import { menu, allItems } from "@/lib/menu";
import type { MenuItem } from "@/lib/types";

const ease = [0.22, 1, 0.36, 1] as const;

const panelVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? "55%" : "-55%",
    opacity: 0,
    scale: 0.97,
  }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? "-55%" : "55%",
    opacity: 0,
    scale: 0.97,
  }),
};

export default function SwipePage() {
  const [loading, setLoading] = useState(true);
  const [[activeIndex, direction], setActive] = useState<[number, number]>([0, 0]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const activeCategory = menu[activeIndex];

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(menu.length - 1, index));
    if (clamped === activeIndex) return;
    setActive([clamped, clamped > activeIndex ? 1 : -1]);
  };

  const selectById = (id: string) => {
    const idx = menu.findIndex((c) => c.id === id);
    if (idx !== -1) goTo(idx);
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allItems.filter(
      (it) =>
        it.name.toLowerCase().includes(q) ||
        it.description?.toLowerCase().includes(q) ||
        it.categoryName.toLowerCase().includes(q)
    );
  }, [query]);

  const isSearching = query.trim().length > 0;

  return (
    <div className="min-h-[100dvh]">
      <Header
        switchHref="/single"
        switchLabel="Single-page view"
        right={
          <button
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Toggle search"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
              searchOpen
                ? "border-gold-400/40 bg-gold-400/15 text-gold-200"
                : "border-cream-100/10 text-cream-100/70 hover:text-cream-100"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M20 20l-3.2-3.2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        }
      />

      {/* search drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="glass sticky top-[61px] z-30 overflow-hidden border-b border-cream-100/[0.06]"
          >
            <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
              <SearchBar value={query} onChange={setQuery} autoFocus />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* category nav (hidden while searching) */}
      {!isSearching && (
        <div className="glass sticky top-[61px] z-20 border-b border-cream-100/[0.06] py-2">
          <div className="mx-auto max-w-6xl">
            <CategoryNav
              categories={menu}
              activeId={activeCategory.id}
              onSelect={selectById}
              layoutId="swipe-pill"
            />
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6">
        {loading ? (
          <div className="pt-6">
            <div className="mb-10 h-10 w-56 animate-pulse rounded-lg bg-cream-100/[0.06]" />
            <SkeletonGrid count={6} />
          </div>
        ) : isSearching ? (
          <SearchResults
            query={query}
            results={searchResults}
            onOpen={setSelected}
            onClear={() => setQuery("")}
          />
        ) : (
          <div className="relative overflow-hidden">
            <motion.div
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                const power = info.offset.x + info.velocity.x * 0.2;
                if (power < -90) goTo(activeIndex + 1);
                else if (power > 90) goTo(activeIndex - 1);
              }}
            >
              <AnimatePresence custom={direction} mode="popLayout" initial={false}>
                <motion.section
                  key={activeCategory.id}
                  custom={direction}
                  variants={panelVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease }}
                >
                  {/* category hero */}
                  <div className="mb-8 pt-4">
                    <div className="flex items-center gap-3 text-gold-300/70">
                      <span className="font-display text-sm italic">
                        {String(activeIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px w-8 hairline" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.22em]">
                        {activeCategory.items.length}{" "}
                        {activeCategory.items.length === 1 ? "dish" : "dishes"}
                      </span>
                    </div>
                    <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-cream-50 sm:text-5xl">
                      {activeCategory.name}
                    </h1>
                    {activeCategory.tagline && (
                      <p className="mt-2 text-sm text-cream-100/55">
                        {activeCategory.tagline}
                      </p>
                    )}
                  </div>

                  {/* cards */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {activeCategory.items.map((item, i) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        index={i}
                        onOpen={setSelected}
                        featured={
                          item.tags.includes("chef") ||
                          item.tags.includes("bestseller")
                        }
                      />
                    ))}
                  </div>
                </motion.section>
              </AnimatePresence>
            </motion.div>

            {/* hint */}
            <p className="mt-10 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-cream-100/30">
              ← swipe to explore categories →
            </p>
          </div>
        )}
      </main>

      {/* progress dots */}
      {!isSearching && !loading && (
        <div className="glass fixed inset-x-0 bottom-0 z-30 border-t border-cream-100/[0.06]">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-4">
            {menu.map((c, i) => (
              <button
                key={c.id}
                onClick={() => goTo(i)}
                aria-label={`Go to ${c.name}`}
                className="group p-1"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-6 bg-gold-gradient"
                      : "w-1.5 bg-cream-100/25 group-hover:bg-cream-100/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      )}

      <ItemDetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

function SearchResults({
  query,
  results,
  onOpen,
  onClear,
}: {
  query: string;
  results: (MenuItem & { categoryName: string })[];
  onOpen: (item: MenuItem) => void;
  onClear: () => void;
}) {
  if (results.length === 0) {
    return (
      <EmptyState
        title="No dishes found"
        message={`We couldn't find anything for "${query}". Try another dish or category.`}
        onReset={onClear}
      />
    );
  }
  return (
    <div className="pt-4">
      <p className="mb-8 text-sm text-cream-100/55">
        <span className="font-display text-lg text-cream-50">{results.length}</span>{" "}
        {results.length === 1 ? "result" : "results"} for “{query}”
      </p>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((item, i) => (
          <div key={item.id}>
            <span className="mb-2 ml-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-gold-300/60">
              {item.categoryName}
            </span>
            <MenuCard item={item} index={i} onOpen={onOpen} />
          </div>
        ))}
      </div>
    </div>
  );
}
