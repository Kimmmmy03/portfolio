import { about, languages } from "@/data/resume";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-line py-14 sm:py-28">
      <div className="container-content">
        <SectionHeading index="01" eyebrow="About" title="A bit about me" />

        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-5">
            {about.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-lg leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-card p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Languages
              </h3>
              <ul className="mt-4 space-y-4">
                {languages.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-ink">{lang.name}</span>
                    <span className="text-right text-sm text-subtle">
                      {lang.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
