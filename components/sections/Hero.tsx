"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Award, CalendarCheck, Download, MapPin } from "lucide-react";
import { profile, highlights, availability } from "@/data/resume";
import { SocialLinks } from "../SocialLinks";
import { AuroraBackground } from "../AuroraBackground";
import CountUp from "../reactbits/CountUp";
import RotatingText from "../reactbits/RotatingText";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.05 },
    },
  };
  const item = {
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
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* ambient background */}
      <AuroraBackground />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent-soft/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[24rem] w-[24rem] rounded-full bg-emerald2/10 blur-[120px]" />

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
              <span>Software Engineering student &amp; aspiring</span>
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
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={profile.resumePath}
                download={profile.resumeDownloadName}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
              >
                Contact Me
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8">
              <SocialLinks includeEmail />
            </motion.div>
          </motion.div>

          {/* Portrait — transparent cutout over a gradient panel */}
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="relative mx-auto w-full max-w-[19rem] sm:max-w-sm"
          >
            {/* decorative accent square peeking behind the arch */}
            <div
              aria-hidden
              className="absolute -right-3 top-8 h-16 w-16 rounded-2xl border-2 border-accent/30"
            />
            <div
              aria-hidden
              className="absolute -left-3 bottom-24 h-2.5 w-2.5 rounded-full bg-accent"
            />

            {/* arch frame */}
            <div className="relative overflow-hidden rounded-t-[9rem] rounded-b-[2.5rem] border border-line bg-gradient-to-b from-emerald2/25 via-accent/10 to-card/30 px-5 pt-8">
              {/* dotted texture */}
              <div
                aria-hidden
                className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
              />
              {/* soft glow behind the head */}
              <div
                aria-hidden
                className="absolute left-1/2 top-6 h-44 w-44 -translate-x-1/2 rounded-full bg-accent-soft/30 blur-3xl"
              />
              {/* the cutout: fills the arch, bottom fades into the frame */}
              <Image
                src={profile.photoPath}
                alt={`Portrait of ${profile.name}`}
                width={2244}
                height={2464}
                priority
                sizes="(min-width: 1024px) 352px, (min-width: 640px) 320px, 288px"
                className="relative z-10 mx-auto h-auto w-full object-bottom [mask-image:linear-gradient(to_bottom,black_92%,transparent_100%)]"
              />
            </div>

            {/* floating credibility chip */}
            <div className="absolute -left-3 bottom-8 z-20 flex items-center gap-1.5 rounded-full border border-line bg-card/90 px-3 py-1.5 shadow-lg backdrop-blur sm:-left-6">
              <Award className="h-4 w-4 text-accent" />
              <span className="text-xs font-semibold text-ink">
                2× Intl. Gold
              </span>
            </div>
          </motion.div>
        </div>

        {/* stat strip */}
        <motion.dl
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4"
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
