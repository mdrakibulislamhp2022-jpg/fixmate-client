export default function Loading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="mb-8 space-y-3">
        <div className="h-9 w-72 animate-pulse rounded bg-base-200" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-base-200" />
      </div>
      <div className="mb-8 h-36 animate-pulse rounded-2xl bg-base-200" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-base-300">
            <div className="h-48 animate-pulse bg-base-200" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-base-200" />
              <div className="h-5 w-full animate-pulse rounded bg-base-200" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-base-200" />
              <div className="h-8 w-28 animate-pulse rounded bg-base-200" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
