"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => { };
const onClient = () => true;
const onServer = () => false;

/**
 * True once hydrated. Needed wherever the first client render can't match the
 * server's - the theme (unknown until localStorage is read) and the clock.
 *
 * Uses useSyncExternalStore rather than `setState` in an effect, which
 * triggers a cascading render and is flagged by react-hooks lint.
 */
export function useIsClient() {
  return useSyncExternalStore(noop, onClient, onServer);
}
