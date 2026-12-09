"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { profile } from "@/data/resume";
import { buildBadgeImages, type BadgeImages } from "@/lib/badge";

// three.js lives in its own chunk, fetched only when the badge is about to be
// shown, so it never blocks the first paint of the hero text.
const Lanyard = dynamic(() => import("./reactbits/Lanyard"), { ssr: false });

const PHOTO = "/profile-card.webp";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static badge for devices without WebGL. */
function StaticBadge() {
  return (
    <div className="flex h-full items-start justify-center pt-10">
      <div className="relative w-[15rem] rotate-[-3deg] overflow-hidden rounded-3xl border border-line bg-[#0b1220] p-4 shadow-2xl sm:w-[17rem]">
        <div className="mx-auto mb-4 h-2.5 w-16 rounded-full bg-white/10" />
        <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-teal-400/30 to-[#121c2e]">
          <Image
            src={PHOTO}
            alt={`Portrait of ${profile.name}`}
            width={1100}
            height={1201}
            sizes="272px"
            className="h-auto w-full"
            priority
          />
        </div>
        <p className="mt-4 text-center font-display text-2xl font-semibold text-white">
          {profile.shortName}
        </p>
        <p className="mt-1 text-center text-sm font-semibold text-teal-400">{profile.role}</p>
      </div>
    </div>
  );
}

export function HeroLanyard({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"pending" | "3d" | "static">("pending");
  const [images, setImages] = useState<BadgeImages | null>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) {
      setMode("static");
      return;
    }
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(max-width: 1023px)");
    const onMq = () => setCompact(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);

    let cancelled = false;
    let idle: number | undefined;
    const begin = () => {
      const run = () => {
        buildBadgeImages(PHOTO)
          .then((imgs) => {
            if (cancelled) return;
            setImages(imgs);
            setMode("3d");
          })
          .catch(() => !cancelled && setMode("static"));
      };
      // Let the hero text paint first.
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(run, { timeout: 1200 });
      } else {
        idle = globalThis.setTimeout(run, 200) as unknown as number;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          begin();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      mq.removeEventListener("change", onMq);
      if (idle !== undefined) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
        window.clearTimeout(idle);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      role="img"
      aria-label={`Interactive ID badge of ${profile.name}. Drag to swing, tap to flip.`}
    >
      {mode === "static" ? <StaticBadge /> : null}
      {mode === "3d" && images ? (
        <Lanyard
          className="animate-fade-in"
          frontImage={images.front}
          backImage={images.back}
          strapImage={images.strap}
          strapColor="#0b1220"
          cardColor="#0b1220"
          finish="glossy"
          metal="silver"
          cornerRadius={0.35}
          size={compact ? 0.7 : 0.6}
          strapLength={compact ? 0.32 : 0.42}
          strapWidth={0.7}
          gravity={1}
          damping={0.5}
          elasticity={0.5}
          breeze={0.4}
        />
      ) : null}
      {mode === "3d" ? (
        <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
          Drag to swing · tap to flip
        </p>
      ) : null}
    </div>
  );
}
