"use client";

import {
  Boxes,
  CheckCircle2,
  Compass,
  FileText,
  MapPin,
  Navigation,
  ShieldCheck,
  Truck,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useGetMe, useGetMyCourierProfile } from "@/hooks";
import { cn } from "@/lib/utils";

export default function CourierDashboardPage() {
  const { data: userResponse } = useGetMe();
  const user = userResponse?.data;

  const { data: profileResponse, isLoading: isLoadingProfile } =
    useGetMyCourierProfile();
  const profile = profileResponse?.data;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-8">
      {/* Welcome Banner - Sleek Dark/Emerald Logistics Hero */}
      <div className="relative overflow-hidden rounded-[2rem] border border-emerald-500/20 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/90 p-7 sm:p-10 text-white shadow-xl">
        {/* Subtle technical grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-400" />
              </span>
              COURIER FLEET RIDER
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-heading">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
                Rider {user?.name || "Partner"}
              </span>
              !
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
              Access your daily dispatch batches, confirm delivery OTPs, and
              coordinate transit handovers with your assigned regional hub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/dashboard/courier/profile"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-2xl gap-2.5 font-semibold border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-md transition-all duration-200 text-xs sm:text-sm h-12 px-5",
              )}
            >
              <FileText className="size-4 text-emerald-400" />
              <span>Fleet Profile</span>
            </Link>
            <Link
              href="/dashboard/courier/deliveries"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "rounded-2xl gap-2.5 font-semibold shadow-lg shadow-emerald-500/25 bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all duration-200 text-xs sm:text-sm h-12 px-6",
              )}
            >
              <Truck className="size-4" />
              <span>Deliveries Queue</span>
            </Link>
          </div>
        </div>

        {/* Ambient glow */}
        <div className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-emerald-500/20 blur-3xl" />
      </div>

      {/* Metrics Row - Elevated Tactile Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Assigned Hub
              </span>
              <p className="text-lg font-extrabold tracking-tight text-foreground truncate">
                {isLoadingProfile
                  ? "Loading..."
                  : profile?.hub?.name || "Main Terminal"}
              </p>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20 transition-transform duration-300 group-hover:scale-105">
              <MapPin className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Vehicle Type
              </span>
              <p className="text-lg font-extrabold tracking-tight text-foreground uppercase truncate">
                {isLoadingProfile ? "-" : profile?.vehicleType || "MOTORBIKE"}
              </p>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-1 ring-blue-500/20 transition-transform duration-300 group-hover:scale-105">
              <Truck className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-pink-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Capacity Limit
              </span>
              <p className="text-xl font-extrabold tracking-tight text-foreground">
                {isLoadingProfile
                  ? "-"
                  : `${profile?.maxCapacityKg || 25} KG`}
              </p>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/20 transition-transform duration-300 group-hover:scale-105">
              <Boxes className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-lime-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Duty Status
              </span>
              <div className="pt-0.5">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/25">
                  <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
                  On-Duty & Ready
                </span>
              </div>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20 transition-transform duration-300 group-hover:scale-105">
              <CheckCircle2 className="size-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Courier Profile & Fleet Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Vehicle & Registration Details */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Navigation className="size-4" />
              </div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Vehicle & Registration Details
              </h2>
            </div>
          </div>

          <Card className="rounded-3xl border-border/60 bg-card/80 p-6 sm:p-7 shadow-sm backdrop-blur-md">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="group rounded-2xl border border-border/60 bg-muted/30 p-4 transition-colors hover:border-emerald-500/30 hover:bg-muted/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Vehicle Number
                    </span>
                    <Truck className="size-3.5 text-muted-foreground/60" />
                  </div>
                  <p className="font-mono text-sm sm:text-base font-bold tracking-wide text-foreground">
                    {profile?.vehicleNumber || "DHAKA-METRO-HA-1234"}
                  </p>
                </div>

                <div className="group rounded-2xl border border-border/60 bg-muted/30 p-4 transition-colors hover:border-emerald-500/30 hover:bg-muted/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Current Transit Zone
                    </span>
                    <Compass className="size-3.5 text-muted-foreground/60" />
                  </div>
                  <p className="text-sm sm:text-base font-bold text-foreground">
                    {profile?.currentZone ||
                      profile?.hub?.zone ||
                      "Central Hub Zone"}
                  </p>
                </div>

                <div className="group rounded-2xl border border-border/60 bg-muted/30 p-4 transition-colors hover:border-emerald-500/30 hover:bg-muted/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Driving License
                    </span>
                    <UserCheck className="size-3.5 text-muted-foreground/60" />
                  </div>
                  <p className="font-mono text-sm sm:text-base font-bold text-foreground">
                    {profile?.drivingLicense
                      ? "Verified"
                      : "Submitted for Review"}
                  </p>
                </div>

                <div className="group rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 transition-colors hover:border-emerald-500/40 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700/80 dark:text-emerald-300/80">
                      Verification Audit
                    </span>
                    <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <p className="text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                    <span>Courier Fleet Active</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Courier Guidelines */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5 px-1">
            <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
              <ShieldCheck className="size-4" />
            </div>
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Rider Guidelines
            </h2>
          </div>

          <Card className="rounded-3xl border-border/60 bg-gradient-to-b from-card/90 to-muted/30 p-6 shadow-sm backdrop-blur-md">
            <CardContent className="p-0 space-y-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              <div className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  1
                </span>
                <p>
                  Always request the{" "}
                  <strong className="font-semibold text-foreground">
                    Delivery OTP
                  </strong>{" "}
                  from the receiver before handing over fragile or standard
                  consignments.
                </p>
              </div>

              <div className="h-px bg-border/50" />

              <div className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  2
                </span>
                <p>
                  Report failed delivery attempts immediately to allow hub
                  rerouting or rescheduled delivery.
                </p>
              </div>

              <div className="h-px bg-border/50" />

              <div className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                  3
                </span>
                <p>
                  Inspect volumetric weight limits when accepting bulk items.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}