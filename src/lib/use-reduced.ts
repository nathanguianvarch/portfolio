"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSnapshot() {
  const override = new URLSearchParams(window.location.search).get("motion");
  if (override === "off") return true;
  if (override === "on") return false;
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Single source of truth for "should this animate?".
 *
 * Reads prefers-reduced-motion, with a `?motion=off` / `?motion=on` override
 * for inspecting the site in its settled state.
 *
 * Resolved through useSyncExternalStore rather than an effect, so the answer
 * is known on the first client render. Components branch on it to render
 * plain, un-animated DOM - reduced-motion users get the finished design
 * immediately, never a paused first frame or a flash of animated markup.
 */
export function useReduced() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
