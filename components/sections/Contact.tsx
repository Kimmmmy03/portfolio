import { ArrowUpRight, CalendarCheck, Github, Linkedin, Mail } from "lucide-react";
import { profile, availability } from "@/data/resume";
import { Reveal } from "../Reveal";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    // brand styling: icon chip bg, hover ring/border, value colour
    chip: "bg-accent text-paper",
    hover: "hover:border-accent hover:shadow-accent/10",
    value_color: "text-accent",
  },
  {
    label: "LinkedIn",
    value: "in/akmal-hakimi-bin-abd-rashid",
    href: profile.socials.linkedin,
    Icon: Linkedin,
    chip: "bg-[#0A66C2] text-white",
    hover: "hover:border-[#0A66C2] hover:shadow-[#0A66C2]/10",
    value_color: "text-[#0A66C2] dark:text-[#4c9fe6]",
  },
  {
    label: "GitHub",
    value: "github.com/Kimmmmy03",
    href: profile.socials.github,
    Icon: Github,
    chip: "bg-[#181717] text-white",
    hover: "hover:border-ink hover:shadow-black/10",
    value_color: "text-ink",
  },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="container-content">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="font-mono text-xs text-subtle">06</span>
            <span className="h-px w-8 bg-line" />
            <span className="eyebrow">Contact</span>
          </div>
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-5xl">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m actively looking for a software engineering internship. If you
            think I&apos;d be a good fit for your team, I&apos;d love to hear from
            you.
          </p>

          {/* Availability */}
          <div className="mx-auto mt-6 inline-flex max-w-xl items-center gap-2.5 rounded-full border border-emerald2/30 bg-emerald2/10 px-4 py-2 text-sm text-emerald2">
            <CalendarCheck className="h-4 w-4 shrink-0" />
            <span className="font-medium">{availability.full}</span>
          </div>

          <div className="mt-8">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Say hello
            </a>
          </div>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
          {channels.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${c.hover}`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl ${c.chip}`}
                  >
                    <c.Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-subtle">
                  {c.label}
                </p>
                <p
                  className={`mt-1 break-words text-sm font-medium underline-offset-4 group-hover:underline ${c.value_color}`}
                >
                  {c.value}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
