export default function PublicLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-background animate-pulse">
      {/* Header skeleton */}
      <div className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/85 backdrop-blur-md h-16 sm:h-20 flex items-center px-4 sm:px-8 justify-between">
        <div className="flex items-center gap-2.5">
          <div className="size-8 rounded-xl bg-muted" />
          <div className="h-6 w-32 rounded-lg bg-muted" />
        </div>
        <div className="hidden md:flex items-center gap-6">
          <div className="h-4 w-16 rounded-md bg-muted/70" />
          <div className="h-4 w-20 rounded-md bg-muted/70" />
          <div className="h-4 w-16 rounded-md bg-muted/70" />
        </div>
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-20 rounded-xl bg-muted/70" />
          <div className="h-9 w-24 rounded-xl bg-muted" />
        </div>
      </div>

      {/* Hero section skeleton */}
      <div className="flex flex-col items-center justify-center text-center gap-5 py-20 sm:py-24 px-4 max-w-4xl mx-auto w-full">
        <div className="h-6 w-36 rounded-full bg-muted/80" />
        <div className="space-y-3 w-full flex flex-col items-center">
          <div className="h-11 sm:h-12 w-11/12 max-w-2xl rounded-2xl bg-muted" />
          <div className="h-11 sm:h-12 w-3/4 max-w-xl rounded-2xl bg-muted/70" />
        </div>
        <div className="h-4 w-4/5 max-w-md rounded-lg bg-muted/50 mt-1" />
        <div className="flex flex-wrap items-center justify-center gap-3.5 mt-3">
          <div className="h-11 w-36 rounded-2xl bg-muted" />
          <div className="h-11 w-36 rounded-2xl bg-muted/70" />
        </div>
      </div>

      {/* Content cards skeleton */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl border border-border/60 bg-card/80 p-7 shadow-2xs space-y-4"
          >
            <div className="size-12 rounded-2xl bg-muted" />
            <div className="h-5 w-2/3 rounded-lg bg-muted/80" />
            <div className="space-y-2 pt-1">
              <div className="h-3.5 w-full rounded-md bg-muted/60" />
              <div className="h-3.5 w-5/6 rounded-md bg-muted/40" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}