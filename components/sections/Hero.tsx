"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowDown, CalendarCheck, Download, MapPin } from "lucide-react";
import { profile, highlights, availability } from "@/data/resume";
import { SocialLinks } from "../SocialLinks";
import { AuroraBackground } from "../AuroraBackground";
import { HeroLanyard } from "../HeroLanyard";
import CountUp from "../reactbits/CountUp";
import RotatingText from "../reactbits/RotatingText";

export function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };
  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] },
    },
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-40 sm:pb-28"
    >
      {/* ambient background */}
      <AuroraBackground />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] hidden h-[28rem] w-[28rem] rounded-full bg-accent-soft/20 blur-[120px] lg:block" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] hidden h-[24rem] w-[24rem] rounded-full bg-emerald2/10 blur-[120px] lg:block" />

      <div className="container-content relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald2/30 bg-emerald2/10 px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald2 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald2" />
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-emerald2">
                  {availability.badge}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle">
                <CalendarCheck className="h-3.5 w-3.5" />
                {availability.short}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-medium text-ink sm:text-xl"
            >
              <span className="basis-full sm:basis-auto">Software Engineering student &amp;</span>
              <span>aspiring</span>
              <RotatingText
                texts={[...profile.roles]}
                mainClassName="overflow-hidden rounded-md bg-accent/10 px-2 py-0.5 font-semibold text-accent"
                splitLevelClassName="overflow-hidden"
                staggerFrom="last"
                staggerDuration={0.02}
                rotationInterval={2200}
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              />
              <span>engineer</span>
            </motion.p>

            <motion.p
              variants={item}
              className="mt-4 max-w-xl text-base leading-relaxed text-muted"
            >
              I turn ideas into production-grade full-stack, mobile, and
              applied-AI systems, from RAG pipelines to multi-agent LLM
              workflows.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-4 flex items-center gap-2 text-sm text-subtle"
            >
              <MapPin className="h-4 w-4" />
              {profile.location}
            </motion.div>

            <motion.div
              variants={item}
              className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center"
            >
              <a
                href={profile.resumePath}
                download={profile.resumeDownloadName}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5 sm:py-2.5"
              >
                <Download className="h-4 w-4" />
                <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">Download Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent sm:py-2.5"
              >
                Contact Me
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8">
              <SocialLinks includeEmail />
            </motion.div>
          </motion.div>

          {/* Interactive lanyard ID badge (React Bits). On large screens the
              strap is pulled up behind the nav so it looks like it hangs from
              the top of the page; the top edge fades in either way. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative -mt-4 lg:-mb-10 lg:-ml-24 lg:-mr-6 lg:-mt-40"
          >
            <HeroLanyard className="w-full" />
          </motion.div>
        </div>

        {/* stat strip */}
        <motion.dl
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4"
        >
          {highlights.map((h) => (
            <div key={h.label} className="bg-paper p-5 text-center sm:text-left">
              <dt className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                {h.text ? (
                  h.text
                ) : (
                  <>
                    {h.prefix}
                    <CountUp to={h.to ?? 0} duration={1.6} className="tabular-nums" />
                    {h.suffix}
                  </>
                )}
              </dt>
              <dd className="mt-1 text-xs text-subtle sm:text-sm">{h.label}</dd>
            </div>
          ))}
        </motion.dl>

        <a
          href="#about"
          className="mt-14 hidden items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-subtle transition-colors hover:text-accent sm:flex"
        >
          Scroll to explore <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
