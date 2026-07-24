"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import Aurora from "./reactbits/Aurora";
import { useTheme } from "./ThemeProvider";

// Warm, on-brand tuning of the Aurora background. Kept subtle and masked so it
// reads as ambient light rather than a flashy gradient.
const DARK_STOPS = ["#4338ca", "#14b8a6", "#4338ca"];
const LIGHT_STOPS = ["#6366f1", "#2dd4bf", "#818cf8"];

export function AuroraBackground() {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Skip the WebGL canvas entirely when the user prefers reduced motion.
  if (!mounted || reduce) return null;

  const isDark = theme === "dark";

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-0"
      style={{
        opacity: isDark ? 0.55 : 0.35,
        maskImage: "linear-gradient(to bottom, black 0%, transparent 78%)",
        WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 78%)",
      }}
    >
      <Aurora
        colorStops={isDark ? DARK_STOPS : LIGHT_STOPS}
        amplitude={0.9}
        blend={0.6}
        speed={0.35}
      />
    </div>
  );
}
