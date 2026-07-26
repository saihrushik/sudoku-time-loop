"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Header } from "@/components/Header";
import { CategoryNav } from "@/components/CategoryNav";
import { SearchBar } from "@/components/SearchBar";
import { CategoryBlock } from "@/components/CategoryBlock";
import { ItemDetailModal } from "@/components/ItemDetailModal";
import { SkeletonGrid } from "@/components/SkeletonCard";
import { EmptyState } from "@/components/EmptyState";
import { menu, restaurant } from "@/lib/menu";
import type { MenuItem } from "@/lib/types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function SinglePage() {
  const [loading, setLoading] = useState(true);
  const [activeId, setActiveId] = useState(menu[0].id);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<MenuItem | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isClickScrolling = useRef(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  // Scrollspy
  useEffect(() => {
    if (loading || query) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [loading, query]);

  const scrollToCategory = (id: string) => {
    const el = sectionRefs.current[id];
    if (!el) return;
    isClickScrolling.current = true;
    setActiveId(id);
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
  };

  const filteredMenu = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return menu;
    return menu
      .map((c) => ({
        ...c,
        items: c.items.filter(
          (it) =>
            it.name.toLowerCase().includes(q) ||
            it.description?.toLowerCase().includes(q)
        ),
      }))
      .filter((c) => c.items.length > 0);
  }, [query]);

  const isSearching = query.trim().length > 0;

  return (
    <div className="smooth-scroll min-h-[100dvh]">
      {/* scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gold-gradient"
      />

      <Header switchHref="/swipe" switchLabel="Side-swipe view" />

      {/* sticky sub-bar: search + category nav */}
      <div className="glass sticky top-[61px] z-30 border-b border-cream-100/[0.06]">
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        {!isSearching && (
          <div className="mx-auto max-w-6xl border-t border-cream-100/[0.05] pb-1">
            <CategoryNav
              categories={menu}
              activeId={activeId}
              onSelect={scrollToCategory}
              layoutId="single-pill"
            />
          </div>
        )}
      </div>

      {/* hero */}
      {!isSearching && (
        <section className="mx-auto max-w-6xl px-6 pb-4 pt-16 text-center sm:pt-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-300/70"
          >
            The Menu
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="mx-auto mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.98] tracking-tight text-cream-50 sm:text-7xl"
          >
            Everything, <span className="text-gradient-gold">on one page.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cream-100/60"
          >
            {restaurant.note}
          </motion.p>
        </section>
      )}

      <main className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
        {loading ? (
          <div className="pt-16">
            <div className="mx-auto mb-10 h-10 w-56 animate-pulse rounded-lg bg-cream-100/[0.06]" />
            <SkeletonGrid count={6} />
          </div>
        ) : isSearching ? (
          filteredMenu.length === 0 ? (
            <EmptyState
              title="No dishes found"
              message={`Nothing matched “${query}”. Try another dish or category.`}
              onReset={() => setQuery("")}
            />
          ) : (
            <div className="pt-10">
              <p className="mb-4 text-sm text-cream-100/55">
                Showing matches for “{query}”
              </p>
              {filteredMenu.map((category, i) => (
                <CategoryBlock
                  key={category.id}
                  category={category}
                  index={i}
                  onOpen={setSelected}
                />
              ))}
            </div>
          )
        ) : (
          <>
            {menu.map((category, i) => (
              <div key={category.id}>
                <CategoryBlock
                  ref={(el) => {
                    sectionRefs.current[category.id] = el;
                  }}
                  category={category}
                  index={i}
                  onOpen={setSelected}
                />
                {i < menu.length - 1 && (
                  <div className="flex items-center justify-center gap-3 py-2">
                    <span className="h-px w-16 hairline" />
                    <span className="text-gold-400/40">✦</span>
                    <span className="h-px w-16 hairline" />
                  </div>
                )}
              </div>
            ))}
          </>
        )}
      </main>

      {/* footer */}
      <footer className="border-t border-cream-100/[0.07] py-14">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h3 className="font-display text-2xl text-cream-50">{restaurant.name}</h3>
          <p className="mt-3 text-sm text-cream-100/50">{restaurant.location}</p>
          <p className="mt-1 text-sm text-cream-100/50">
            <a className="transition hover:text-gold-200" href={`tel:${restaurant.phone}`}>
              {restaurant.phone}
            </a>{" "}
            · {restaurant.website}
          </p>
        </div>
      </footer>

      <ItemDetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
