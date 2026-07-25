import Link from "next/link";
import type { Metadata } from "next";
import { NotFoundArt } from "@/components/not-found-art";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center gap-8 overflow-hidden px-6 text-center">
      <NotFoundArt />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <p className="text-ink-muted max-w-md text-lg">
          This page doesn&apos;t exist. Which, to be fair, is one way to keep the
          bundle small.
        </p>

        <Link
          href="/"
          className="bg-ink text-bg mt-2 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-medium transition-transform hover:scale-[1.03]"
          style={{ boxShadow: "var(--shadow-pill)" }}
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
