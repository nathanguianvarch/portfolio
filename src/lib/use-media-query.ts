"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Resolved through useSyncExternalStore so the answer is known on the first
 * client render, before paint. Server snapshot is always false - treat the
 * query as "not matched" during SSR and design the fallback accordingly.
 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
