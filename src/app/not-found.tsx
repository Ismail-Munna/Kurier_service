import { ArrowLeft, Home, PackageSearch } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 text-center">
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 size-80 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center gap-6 max-w-md rounded-3xl border border-border/60 bg-card/80 p-8 sm:p-10 shadow-sm backdrop-blur-md">
        {/* Icon */}
        <div className="flex size-20 items-center justify-center rounded-3xl bg-primary/10 text-primary ring-1 ring-primary/20">
          <PackageSearch className="size-10" />
        </div>

        {/* Error Code */}
        <p className="text-7xl sm:text-8xl font-black tracking-tight text-foreground/10 select-none leading-none">
          404
        </p>

        {/* Heading */}
        <div className="space-y-2.5 -mt-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
            Parcel Not Found
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The page you are looking for has been moved, deleted, or never
            existed. Let&apos;s get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full pt-1">
          <Link href="/" className="w-full sm:w-auto">
            <Button className="w-full gap-2 rounded-xl px-5 font-semibold shadow-sm">
              <Home className="size-4" />
              Back to Home
            </Button>
          </Link>
          <Link href="/track" className="w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full gap-2 rounded-xl px-5 font-semibold"
            >
              <ArrowLeft className="size-4" />
              Track a Parcel
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}