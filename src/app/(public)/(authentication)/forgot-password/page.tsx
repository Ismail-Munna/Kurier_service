import Link from "next/link";
import ForgotPasswordForm from "@/components/form/forgot-password-form";

export const metadata = {
  title: "Forgot Password | Courier Service",
  description:
    "Request a reset code for your Courier Service account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-background">
      {/* Left Column: Brand Header & Form Container */}
      <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:p-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/80 px-3.5 py-2 text-sm font-bold tracking-tight text-foreground shadow-2xs transition-colors hover:border-primary/40 hover:bg-muted/50"
          >
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
            </span>
            <span>Courier Service</span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center py-4">
          <div className="w-full max-w-sm sm:max-w-md rounded-3xl border border-border/60 bg-card/80 p-6 sm:p-8 shadow-sm backdrop-blur-md">
            <ForgotPasswordForm />
          </div>
        </div>

        <div className="text-center lg:text-left text-xs text-muted-foreground">
          Password recovery via one-time reset code
        </div>
      </div>

      {/* Right Column: Visual Showcase */}
      <div className="relative hidden overflow-hidden bg-slate-950 lg:block">
        {/** biome-ignore lint/performance/noImgElement: <explanation> */}
        <img
          src="/courier-service.jpeg"
          alt="Courier Service"
          className="absolute inset-0 h-full w-full object-cover opacity-85 dark:brightness-[0.35] dark:grayscale-[25%]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end p-10 text-white">
          <div className="max-w-md space-y-2 rounded-2xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Account Recovery
            </p>
            <p className="text-sm text-slate-200 leading-relaxed">
              Enter your account email to request a reset code and regain access
              to your parcels, bookings, and fleet dashboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}