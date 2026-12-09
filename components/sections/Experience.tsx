import { ArrowUpRight, Briefcase } from "lucide-react";
import { experience } from "@/data/resume";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-t border-line py-14 sm:py-28">
      <div className="container-content">
        <SectionHeading index="02" eyebrow="Experience" title="Where I work" />

        <div className="space-y-6">
          {experience.map((item, i) => (
            <Reveal key={item.role} delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-card p-5 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row">
                  <div className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl sm:grid border border-line bg-paper text-accent">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-xl font-medium text-ink">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-subtle">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-muted">
                      {item.organization}
                      {item.link ? (
                        <a
                          href={item.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-sm text-accent hover:underline"
                        >
                          {item.link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </p>

                    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li key={tag} className="tag">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
