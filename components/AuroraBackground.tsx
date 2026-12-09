"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useTheme } from "./ThemeProvider";

// Code-split the WebGL component into its own chunk. It's only fetched when the
// component below actually renders it, i.e. on larger screens, so phones never
// download it at all.
const Aurora = dynamic(() => import("./reactbits/Aurora"), { ssr: false });

// On-brand tuning of the Aurora background. Kept subtle and masked so it reads
// as ambient light rather than a flashy gradient.
const DARK_STOPS = ["#4338ca", "#14b8a6", "#4338ca"];
const LIGHT_STOPS = ["#6366f1", "#2dd4bf", "#818cf8"];

export function AuroraBackground() {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Only run the WebGL shader on larger, capable screens. Phones tend to
    // choke on a full-screen fragment shader (blank/frozen tab), so we skip it
    // there and rely on the lightweight grid + glow instead.
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const lowCores =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency > 0 &&
      navigator.hardwareConcurrency <= 4;

    const update = () => setEnabled(mq.matches && !lowCores);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Skip the WebGL canvas for reduced-motion users and on small/low-power devices.
  if (!enabled || reduce) return null;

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
        lightMode={!isDark}
        dpr={1}
      />
    </div>
  );
}
