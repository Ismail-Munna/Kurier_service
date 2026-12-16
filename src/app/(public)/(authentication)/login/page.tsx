import Link from "next/link";
import { Suspense } from "react";
import LoginForm from "@/components/form/login-form";
import { Spinner } from "@/components/ui/spinner";

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2 bg-background">
      {/* Left Side: Clean & Focused Login Area */}
      <div className="flex flex-col justify-between p-6 sm:p-10">
        {/* Brand Logo / Home Link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity"
          >
            <span className="size-2.5 rounded-full bg-primary" />
            <span>Courier Service</span>
          </Link>
        </div>

        {/* Form Wrapper - No extra heavy borders, clean spacing */}
        <div className="mx-auto w-full max-w-sm py-8">
          <Suspense
            fallback={
              <div className="flex min-h-[200px] items-center justify-center">
                <Spinner className="size-6 text-primary" />
              </div>
            }
          >
            <LoginForm />
          </Suspense>
        </div>

        {/* Subtle Footer Note */}
        <p className="text-xs text-muted-foreground text-center lg:text-left">
          &copy; {new Date().getFullYear()} Courier Service. All rights reserved.
        </p>
      </div>

      {/* Right Side: Clean Full-Height Visual Panel */}
      <div className="relative hidden lg:block bg-muted overflow-hidden">
        {/** biome-ignore lint/performance/noImgElement: <explanation> */}
        <img
          src="/courier-service.jpeg"
          alt="Courier Service"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.3] dark:grayscale"
        />
      </div>
    </div>
  );
}