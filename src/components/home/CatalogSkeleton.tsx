/** Placeholder shown while the client catalog hydrates (useSearchParams). */
export function CatalogSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Cargando catálogo"
      className="min-h-screen bg-[#F5F5F7]"
    >
      <div className="h-16 border-b border-slate-200 bg-white" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-8 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-2xl bg-slate-200/70"
          />
        ))}
      </div>
    </div>
  );
}
