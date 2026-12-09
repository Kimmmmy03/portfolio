"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { availability, navSections, profile } from "@/data/resume";
import { ThemeToggle } from "./ThemeToggle";
import { SocialLinks } from "./SocialLinks";

const links = navSections;

/** Tracks which section is currently in the middle band of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  return active;
}

/** Three bars that morph into an X. */
function BurgerIcon({ open }: { open: boolean }) {
  const bar = "absolute left-1/2 h-[2px] w-[18px] -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-out";
  return (
    <span aria-hidden className="relative block h-5 w-5">
      <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[5px]"}`} />
      <span className={`${bar} top-1/2 -translate-y-1/2 ${open ? "scale-x-0 opacity-0" : ""}`} />
      <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[13px]"}`} />
    </span>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pendingScroll = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // While the menu is open: lock page scroll, make the page behind it inert,
  // close on Escape, and close if the screen grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const toggle = toggleRef.current;
    const behind = [document.querySelector("main"), document.querySelector("footer")];
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    behind.forEach((el) => el?.setAttribute("inert", ""));

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);

    // Move focus into the menu.
    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("a")?.focus());

    return () => {
      root.style.overflow = prevOverflow;
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);

      // Scroll to the tapped section once the page can scroll again, else
      // hand focus back to the menu button.
      const target = pendingScroll.current;
      pendingScroll.current = null;
      if (target) {
        const el = document.getElementById(target);
        requestAnimationFrame(() => {
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", `#${target}`);
        });
      } else {
        toggle?.focus();
      }
    };
  }, [open]);

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    pendingScroll.current = id;
    setOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          open
            ? "border-b border-line bg-paper"
            : scrolled
              ? "border-b border-line bg-paper/95 lg:bg-paper/80 lg:backdrop-blur-md"
              : "border-b border-transparent"
        }`}
      >
        <nav className="container-content flex h-16 items-center justify-between" aria-label="Main">
          <a
            href="#top"
            onClick={open ? goTo("top") : undefined}
            className="font-display text-lg font-semibold tracking-tight"
            aria-label="Back to top"
          >
            Akmal<span className="text-accent">.</span>
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-full px-3.5 py-1.5 text-sm transition-colors hover:bg-card hover:text-ink ${
                    isActive ? "bg-card text-ink" : "text-muted"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resumePath}
              download={profile.resumeDownloadName}
              className="hidden rounded-full border border-line bg-card px-4 py-1.5 text-sm text-ink transition-colors hover:border-accent/40 hover:text-accent sm:inline-flex"
            >
              Resume
            </a>
            <ThemeToggle />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors lg:hidden ${
                open ? "border-accent/40 bg-accent/10 text-accent" : "border-line bg-card text-muted"
              }`}
            >
              <BurgerIcon open={open} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
            transition={{ duration: 0.28, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-paper lg:hidden"
          >
            <div className="container-content flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              {/* status */}
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-emerald2/30 bg-emerald2/10 px-3 py-1">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald2" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald2">
                  {availability.short}
                </span>
              </div>

              {/* links */}
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } } }}
                className="divide-y divide-line border-y border-line"
              >
                {links.map((link, i) => {
                  const isActive = active === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      variants={{
                        hidden: { opacity: 0, x: -12 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.3 } },
                      }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={goTo(link.id)}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex items-center gap-4 py-3.5 outline-none focus-visible:bg-card"
                      >
                        <span className={`w-6 font-mono text-xs ${isActive ? "text-accent" : "text-subtle"}`}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`flex-1 font-display text-[1.7rem] leading-none tracking-tight transition-colors ${
                            isActive ? "text-accent" : "text-ink group-active:text-accent"
                          }`}
                        >
                          {link.label}
                        </span>
                        {isActive ? (
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">You&apos;re here</span>
                        ) : (
                          <ArrowRight className="h-4 w-4 text-subtle transition-transform group-active:translate-x-1" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </motion.ul>

              {/* actions */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.3 }}
                className="mt-auto pt-8"
              >
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profile.resumePath}
                    download={profile.resumeDownloadName}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-medium text-paper"
                  >
                    <Download className="h-4 w-4" />
                    Resume
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-3 text-sm font-medium text-ink"
                  >
                    <Mail className="h-4 w-4" />
                    Email me
                  </a>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <SocialLinks />
                  <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                    <MapPin className="h-3.5 w-3.5" />
                    Cyberjaya, MY
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </MotionConfig>
  );
}
