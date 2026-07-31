/** Shimmering skeleton placeholder that mirrors the MenuCard layout. */
export function SkeletonCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-cream-100/5 bg-espresso-800/40 p-6 shadow-card">
      <Shimmer className="mb-4 h-4 w-16 rounded-full" />
      <Shimmer className="mb-3 h-7 w-3/4 rounded-lg" />
      <Shimmer className="mb-2 h-3 w-full rounded" />
      <Shimmer className="mb-6 h-3 w-5/6 rounded" />
      <div className="flex items-center justify-between">
        <Shimmer className="h-5 w-16 rounded-full" />
        <Shimmer className="h-8 w-20 rounded-full" />
      </div>
    </div>
  );
}

function Shimmer({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-cream-100/[0.06] ${className}`}>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-cream-100/[0.08] to-transparent" />
    </div>
  );
}

export function SkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
