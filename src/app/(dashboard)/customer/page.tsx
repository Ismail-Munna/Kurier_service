"use client";

import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  Package,
  PackagePlus,
  ShieldCheck,
  TrendingUp,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useGetCustomerMe, useGetMe, useGetMyShipments } from "@/hooks";
import { cn } from "@/lib/utils";

export default function CustomerDashboardPage() {
  const { data: userResponse } = useGetMe();
  const user = userResponse?.data;

  const { data: customerResponse } = useGetCustomerMe();
  const customer = customerResponse?.data;

  const { data: shipmentsResponse, isLoading: isLoadingShipments } =
    useGetMyShipments();
  const shipments = shipmentsResponse?.data || [];

  const inTransitCount = shipments.filter(
    (s: { status?: string }) =>
      s.status === "IN_TRANSIT" ||
      s.status === "OUT_FOR_DELIVERY" ||
      s.status === "PICKED_UP",
  ).length;

  const deliveredCount = shipments.filter(
    (s: { status?: string }) => s.status === "DELIVERED",
  ).length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-8">
      {/* Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/90 p-7 sm:p-10 text-white shadow-xl">
        {/* Subtle dot grid overlay */}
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
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3.5 py-1 text-xs font-semibold tracking-wide text-primary-foreground backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-primary" />
              </span>
              CUSTOMER PORTAL
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-heading">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-indigo-300 via-sky-200 to-emerald-200 bg-clip-text text-transparent">
                {user?.name || "Customer"}
              </span>
              !
            </h1>

            <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed">
              Manage your parcel consignments, book next-day deliveries, and
              track live status updates across all nationwide transit hubs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/book-parcel"
              className={cn(
                buttonVariants({ variant: "default", size: "lg" }),
                "rounded-2xl gap-2.5 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-200 text-xs sm:text-sm h-12 px-6",
              )}
            >
              <PackagePlus className="size-4" />
              <span>Book New Parcel</span>
            </Link>
            <Link
              href="/track"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-2xl gap-2.5 font-semibold border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white backdrop-blur-md transition-all duration-200 text-xs sm:text-sm h-12 px-5",
              )}
            >
              <Compass className="size-4 text-sky-300" />
              <span>Track Parcel</span>
            </Link>
          </div>
        </div>

        {/* Ambient glow */}
        <div className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-primary/20 blur-3xl" />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-indigo-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Total Consignments
              </span>
              <p className="text-2xl font-extrabold tracking-tight text-foreground">
                {isLoadingShipments ? "-" : shipments.length}
              </p>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-transform duration-300 group-hover:scale-105">
              <Boxes className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 to-orange-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                In Transit
              </span>
              <p className="text-2xl font-extrabold tracking-tight text-foreground">
                {isLoadingShipments ? "-" : inTransitCount}
              </p>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/20 transition-transform duration-300 group-hover:scale-105">
              <Truck className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Delivered
              </span>
              <p className="text-2xl font-extrabold tracking-tight text-foreground">
                {isLoadingShipments ? "-" : deliveredCount}
              </p>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/20 transition-transform duration-300 group-hover:scale-105">
              <CheckCircle2 className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card className="group relative overflow-hidden rounded-2xl border-border/60 bg-card/80 p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-fuchsia-400 opacity-80" />
          <CardContent className="p-0 flex items-center justify-between gap-3">
            <div className="space-y-1.5 min-w-0">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Account Status
              </span>
              <div className="pt-0.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/25">
                  <ShieldCheck className="size-3.5" />
                  Verified Account
                </span>
              </div>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 ring-1 ring-purple-500/20 transition-transform duration-300 group-hover:scale-105">
              <TrendingUp className="size-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Recent Shipments & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Shipments (2 cols on lg) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between px-1">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-foreground">
                Recent Shipments
              </h2>
              <p className="text-xs text-muted-foreground">
                Track status and timeline of your latest bookings
              </p>
            </div>
            <Link
              href="/dashboard/customer/shipments"
              className="inline-flex items-center gap-1 rounded-xl border border-border/70 bg-card/70 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-muted/60 transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <Card className="rounded-3xl border-border/60 bg-card/80 shadow-sm backdrop-blur-md overflow-hidden">
            <CardContent className="p-0">
              {isLoadingShipments ? (
                <div className="flex min-h-[240px] flex-col items-center justify-center gap-2.5 text-muted-foreground">
                  <Spinner className="size-6 text-primary" />
                  <span className="text-xs font-medium">
                    Loading shipments...
                  </span>
                </div>
              ) : shipments.length === 0 ? (
                <div className="flex min-h-[240px] flex-col items-center justify-center p-8 text-center text-muted-foreground">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20 mb-3.5">
                    <Package className="size-7" />
                  </div>
                  <p className="font-bold text-sm text-foreground">
                    No shipments yet
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5 max-w-xs leading-relaxed">
                    You have not booked any parcels yet. Start by calculating a
                    rate or creating a delivery order.
                  </p>
                  <Link
                    href="/book-parcel"
                    className={cn(
                      buttonVariants({ variant: "default", size: "sm" }),
                      "mt-5 rounded-xl gap-2 font-semibold text-xs shadow-sm",
                    )}
                  >
                    <PackagePlus className="size-3.5" />
                    <span>Book Your First Parcel</span>
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-border/60">
                  {shipments.slice(0, 5).map((shipment: any) => (
                    <Link
                      key={shipment.id}
                      href={`/dashboard/shipments/${shipment.id}`}
                      className="flex items-center justify-between gap-4 p-4 sm:px-5 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 group-hover:scale-105 transition-transform">
                          <Package className="size-5" />
                        </div>
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-xs sm:text-sm font-bold text-foreground truncate">
                            {shipment.parcelTitle ||
                              `Consignment #${shipment.id.slice(0, 8)}`}
                          </p>
                          <p className="text-[11px] text-muted-foreground truncate flex items-center gap-1.5">
                            <MapPin className="size-3 shrink-0 text-muted-foreground/70" />
                            <span className="truncate">
                              To:{" "}
                              {shipment.receiverAddress ||
                                shipment.destinationHub?.name ||
                                "Recipient"}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="rounded-full border border-border/80 bg-muted/60 px-2.5 py-1 text-[10px] font-bold text-foreground uppercase tracking-wider">
                          {shipment.status || "PENDING"}
                        </span>
                        <ArrowRight className="size-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Quick Services & Courier Application Banner */}
        <div className="space-y-4">
          <div className="px-1">
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              Services
            </h2>
            <p className="text-xs text-muted-foreground">
              Quick tools & partner options
            </p>
          </div>

          {/* Become a Courier Card */}
          <Card className="group relative overflow-hidden rounded-3xl border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-card/90 to-card p-5 sm:p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-emerald-500/45 hover:shadow-md">
            <CardContent className="p-0 space-y-4">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/25">
                <Truck className="size-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  Earn as a Delivery Partner
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Have a bike, van, or truck? Join our registered courier fleet
                  and start earning on every delivery in your zone.
                </p>
              </div>
              <Link
                href="/courier-apply"
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "w-full rounded-xl gap-2 font-semibold border-emerald-500/35 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-700 dark:hover:text-emerald-300 text-xs h-10 transition-colors",
                )}
              >
                <span>Apply as Courier</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </CardContent>
          </Card>

          {/* Rate Calculator Quick Promo */}
          <Card className="group relative overflow-hidden rounded-3xl border-border/60 bg-card/80 p-5 sm:p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-primary/35 hover:shadow-md">
            <CardContent className="p-0 space-y-4">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/20">
                <Clock className="size-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  Instant Rate Estimator
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Calculate volumetric shipping charges and estimated delivery
                  time between any two national hubs in seconds.
                </p>
              </div>
              <Link
                href="/book-parcel"
                className={cn(
                  buttonVariants({ variant: "secondary", size: "sm" }),
                  "w-full rounded-xl gap-2 font-semibold text-xs h-10 transition-colors",
                )}
              >
                <span>Calculate Shipping Cost</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}