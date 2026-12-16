"use client";

import { Truck } from "lucide-react";
import React from "react";
import { AssignedDeliveriesQueue } from "@/components/modules/courier";

export default function CourierDeliveriesPage() {
  return (
    <div className="space-y-7 max-w-7xl mx-auto pb-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-emerald-500/20 bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950/90 p-6 sm:p-7 text-white shadow-lg">
        {/* Subtle technical grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-300 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-400" />
              </span>
              <Truck className="size-3.5 text-emerald-300" />
              <span>ACTIVE DISPATCH QUEUE</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-heading">
              Assigned Deliveries Queue
            </h1>

            <p className="text-xs sm:text-sm text-slate-300/90 max-w-2xl leading-relaxed">
              Collect parcel delivery OTPs, report handover milestones, and
              inspect delivery routes
            </p>
          </div>

          <div className="hidden sm:flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-emerald-400 backdrop-blur-md">
            <Truck className="size-6" />
          </div>
        </div>

        {/* Ambient glow */}
        <div className="pointer-events-none absolute -right-20 -bottom-20 size-64 rounded-full bg-emerald-500/20 blur-3xl" />
      </div>

      {/* Queue Container */}
      <div className="rounded-3xl border border-border/60 bg-card/80 p-4 sm:p-6 shadow-sm backdrop-blur-md">
        <AssignedDeliveriesQueue />
      </div>
    </div>
  );
}