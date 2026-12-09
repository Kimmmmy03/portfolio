"use client";

import { useEffect, useState } from "react";

/**
 * Subscribes to a CSS media query. Returns `false` during SSR and the first
 * client render, so the server markup is always the lightweight variant.
 */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** True on devices with a mouse/trackpad (not touch-first phones/tablets). */
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
