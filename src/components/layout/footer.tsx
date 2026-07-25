"use client";

import { Magnetic } from "@/components/motion/magnetic";
import { site } from "@/data/site";
import { useIsClient } from "@/lib/use-is-client";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-8">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="bg-surface mb-10 h-px w-full" />

        <div className="text-ink-muted flex flex-col gap-6 pb-10 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>

          <Magnetic>
            <a
              href="#top"
              aria-label="Back to top"
              className="bg-surface hover:bg-surface-hover grid size-10 place-items-center rounded-[14px] transition-colors"
            >
              <ArrowUp size={15} />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Oversized ghost wordmark, cropped by the bottom of the page. */}
      <div aria-hidden className="pointer-events-none select-none">
        <p className="font-display text-ink translate-y-[0.22em] text-center text-[22vw] leading-[0.8] font-bold tracking-tighter opacity-[0.045]">
          {site.firstName}
        </p>
      </div>
    </footer>
  );
}

function useLocalTime() {
  const isClient = useIsClient();
  const [, tick] = useState(0);

  // Re-render on a timer. setState lives in the interval callback, not in the
  // effect body, so it doesn't cascade.
  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 30_000);
    return () => clearInterval(id);
  }, []);

  // Placeholder until hydrated, so server and client markup agree.
  if (!isClient) return "--:--";

  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
}
