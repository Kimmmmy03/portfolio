"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-card
                 text-muted transition-colors hover:text-accent hover:border-accent/40"
    >
      {/* Both icons share one grid cell, so they stay centred while they
          cross-fade between themes. */}
      <Sun className="h-[1.05rem] w-[1.05rem] rotate-0 scale-100 transition-all [grid-area:1/1] dark:-rotate-90 dark:scale-0" />
      <Moon className="h-[1.05rem] w-[1.05rem] rotate-90 scale-0 transition-all [grid-area:1/1] dark:rotate-0 dark:scale-100" />
    </button>
  );
}
