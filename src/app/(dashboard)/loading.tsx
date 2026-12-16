export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-7 p-6 max-w-7xl mx-auto animate-pulse pb-8">
      {/* Page header banner skeleton */}
      <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-gradient-to-r from-card via-card/90 to-muted/40 p-7 sm:p-9 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="h-6 w-36 rounded-full bg-muted" />
            <div className="h-9 w-64 sm:w-80 rounded-xl bg-muted/80" />
            <div className="h-4 w-full max-w-md rounded-md bg-muted/60" />
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-11 w-32 rounded-2xl bg-muted/70" />
            <div className="h-11 w-36 rounded-2xl bg-muted" />
          </div>
        </div>
      </div>

      {/* Stats cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 p-5 shadow-sm space-y-4"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-muted" />
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-2.5 flex-1">
                <div className="h-3 w-24 rounded-md bg-muted/80" />
                <div className="h-7 w-16 rounded-lg bg-muted" />
              </div>
              <div className="size-12 shrink-0 rounded-2xl bg-muted/70" />
            </div>
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className="rounded-3xl border border-border/60 bg-card/80 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/60 bg-muted/20">
          <div className="h-5 w-36 rounded-lg bg-muted" />
          <div className="h-7 w-24 rounded-xl bg-muted/70" />
        </div>
        <div className="divide-y divide-border/60">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-4 px-6 py-4"
            >
              <div className="flex items-center gap-3.5 flex-1 min-w-0">
                <div className="size-10 shrink-0 rounded-2xl bg-muted/80" />
                <div className="space-y-1.5 flex-1 max-w-md">
                  <div className="h-4 w-44 rounded-md bg-muted/80" />
                  <div className="h-3 w-28 rounded-md bg-muted/50" />
                </div>
              </div>
              <div className="hidden sm:block h-4 w-24 rounded-md bg-muted/50" />
              <div className="h-6 w-20 shrink-0 rounded-full bg-muted/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}