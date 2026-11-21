"use client";

import { ArrowLeft, Home, SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0F18] px-6 text-white">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#303B4E] bg-[#1A2435]">
          <SearchX className="h-10 w-10 text-[#00C896]" />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#00C896]">
          Error 404
        </p>

        <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Page not found
        </h1>

        <p className="mx-auto mb-8 max-w-md text-sm leading-6 text-gray-400 sm:text-base">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Please check the URL or return to the homepage.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00C896] px-6 py-3 text-sm font-semibold text-[#0A0F18] transition hover:bg-[#00b386]"
          >
            <Home className="h-4 w-4" />
            Go to Homepage
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#303B4E] bg-[#1A2435] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#243142]"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>

        <div className="mt-12 border-t border-[#303B4E] pt-6">
          <p className="text-xs text-gray-500">
            If you believe this is an error, please contact support.
          </p>
        </div>
      </div>
    </main>
  );
}