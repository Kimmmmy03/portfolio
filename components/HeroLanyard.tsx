"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { availability, highlights, profile } from "@/data/resume";
import { buildBadgeImages, type BadgeImages } from "@/lib/badge";

// three.js lives in its own chunk. It is only fetched on desktops with a
// mouse/trackpad, and only once the badge is about to be shown.
const Lanyard = dynamic(() => import("./reactbits/Lanyard"), { ssr: false });

const PHOTO = "/profile-card.webp";
const DESKTOP_3D = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const stats = highlights.slice(0, 3).map((h) => ({
  value: h.text ?? `${h.prefix ?? ""}${h.to ?? ""}${h.suffix ?? ""}`,
  label: h.label.replace("International", "Intl.").replace(" Semesters", "").replace(" Awards", ""),
}));

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * Lightweight badge for phones, tablets and touch screens: plain HTML/CSS,
 * no WebGL. Hangs from a strap, sways gently (GPU transform only) and flips
 * on tap.
 */
function LiteBadge() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center pb-2">
      {/* strap */}
      <div
        aria-hidden
        className="relative flex h-20 w-8 items-center justify-center overflow-hidden bg-[#0b1220] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]"
      >
        <span className="absolute inset-y-0 left-1 w-px bg-teal-600" />
        <span className="absolute inset-y-0 right-1 w-px bg-teal-600" />
        <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-teal-400 [writing-mode:vertical-rl]">
          AKMAL HAKIMI
        </span>
      </div>

      <div className="badge-sway flex flex-col items-center">
        {/* clip */}
        <div aria-hidden className="h-4 w-10 rounded-md bg-gradient-to-b from-slate-300 to-slate-500 shadow" />
        <div aria-hidden className="-mt-0.5 h-4 w-4 rounded-full border-[3px] border-slate-400" />

        <button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
          aria-label={flipped ? "Show front of badge" : "Show back of badge"}
          className="-mt-1 rounded-[1.6rem] [perspective:1200px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <div
            className={`relative h-[21.5rem] w-[15.3rem] transition-transform duration-700 ease-out [transform-style:preserve-3d] motion-reduce:transition-none ${
              flipped ? "[transform:rotateY(180deg)]" : ""
            }`}
          >
            {/* front */}
            <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-[#121c2e] to-[#0b1220] text-left shadow-2xl ring-1 ring-white/10 [backface-visibility:hidden]">
              <div aria-hidden className="mx-auto mt-3 h-2 w-14 rounded-full bg-black/60 ring-1 ring-white/10" />
              <div className="flex items-baseline justify-between px-4 pt-2">
                <span className="font-display text-sm font-semibold text-white">
                  Akmal<span className="text-teal-400">.</span>
                </span>
                <span className="font-mono text-[8px] tracking-[0.25em] text-slate-400">PORTFOLIO</span>
              </div>
              <div className="mx-4 mt-2 overflow-hidden rounded-2xl bg-gradient-to-b from-teal-400/35 via-teal-700/20 to-[#121c2e] ring-1 ring-white/10">
                <Image
                  src={PHOTO}
                  alt={`Portrait of ${profile.name}`}
                  width={1100}
                  height={1201}
                  sizes="216px"
                  className="mx-auto h-[9.5rem] w-auto object-contain object-bottom pt-2"
                />
              </div>
              <p className="mt-2.5 text-center font-display text-xl font-semibold leading-tight text-white">
                {profile.shortName}
              </p>
              <p className="text-center text-[11px] text-slate-400">Bin Abd Rashid</p>
              <p className="mt-0.5 text-center text-[11px] font-semibold text-teal-400">{profile.role}</p>
              <div className="mx-4 mt-2 grid grid-cols-3 border-t border-white/10 pt-2">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="font-display text-sm font-semibold text-white">{s.value}</p>
                    <p className="font-mono text-[7px] uppercase tracking-wider text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-auto bg-gradient-to-r from-teal-700 to-teal-400 py-1.5 text-center font-mono text-[9px] font-semibold tracking-wider text-[#0b1220]">
                {strip(profile.socials.github)}
              </div>
            </div>

            {/* back */}
            <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.6rem] bg-gradient-to-b from-[#121c2e] to-[#0b1220] text-center shadow-2xl ring-1 ring-white/10 [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <div aria-hidden className="mx-auto mt-3 h-2 w-14 rounded-full bg-black/60 ring-1 ring-white/10" />
              <p className="mt-10 font-display text-4xl font-semibold text-white">
                Akmal<span className="text-teal-400">.</span>
              </p>
              <p className="mt-2 text-xs text-slate-400">{availability.badge}</p>
              <p className="text-xs text-slate-400">{availability.short}</p>
              <div className="mx-8 my-4 h-px bg-white/10" />
              <ul className="space-y-2 px-4 font-mono text-[10px] text-slate-200">
                <li className="break-all text-teal-400">{profile.email}</li>
                <li className="break-all">{strip(profile.socials.linkedin)}</li>
                <li>{strip(profile.socials.github)}</li>
                <li>{profile.location}</li>
              </ul>
              <div className="mt-auto bg-gradient-to-r from-teal-400 to-teal-700 py-1.5 font-mono text-[9px] font-semibold tracking-wider text-[#0b1220]">
                TAP TO FLIP
              </div>
            </div>
          </div>
        </button>
      </div>

      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">Tap the badge to flip</p>
    </div>
  );
}

export function HeroLanyard({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // null = not decided yet (SSR / first paint): CSS shows the lite badge below
  // lg, and reserves space for the 3D one at lg and up.
  const [use3D, setUse3D] = useState<boolean | null>(null);
  const [images, setImages] = useState<BadgeImages | null>(null);

  useEffect(() => {
    const ok = window.matchMedia(DESKTOP_3D).matches && hasWebGL();
    setUse3D(ok);
    if (!ok) return;
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let idle: number | undefined;
    const run = () => {
      buildBadgeImages(PHOTO)
        .then((imgs) => !cancelled && setImages(imgs))
        .catch(() => !cancelled && setUse3D(false));
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        // Let the hero text paint first.
        if ("requestIdleCallback" in window) {
          idle = window.requestIdleCallback(run, { timeout: 1200 });
        } else {
          idle = globalThis.setTimeout(run, 200) as unknown as number;
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      if (idle !== undefined) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
        window.clearTimeout(idle);
      }
    };
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {use3D !== true ? (
        <div className={use3D === false ? "lg:pt-40" : "lg:hidden"}>
          <LiteBadge />
        </div>
      ) : null}

      {use3D !== false ? (
        <div
          className="hidden h-[46rem] [mask-image:linear-gradient(to_bottom,transparent,black_14%)] lg:block"
          role="img"
          aria-label={`Interactive ID badge of ${profile.name}. Drag to swing, click to flip.`}
        >
          {images ? (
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
              size={0.6}
              strapLength={0.42}
              strapWidth={0.7}
              gravity={1}
              damping={0.5}
              elasticity={0.5}
              breeze={0.4}
            />
          ) : null}
          {images ? (
            <p className="pointer-events-none absolute inset-x-0 bottom-1 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
              Drag to swing · click to flip
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
