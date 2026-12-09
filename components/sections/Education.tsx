import { GraduationCap } from "lucide-react";
import { education } from "@/data/resume";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Education() {
  return (
    <section id="education" className="scroll-mt-16 border-t border-line py-14 sm:py-28">
      <div className="container-content">
        <SectionHeading index="05" eyebrow="Education" title="Where I study" />

        <div className="space-y-6">
          {education.map((item, i) => (
            <Reveal key={item.institution} delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-card p-5 sm:p-8">
                <div className="flex flex-col gap-6 sm:flex-row">
                  <div className="hidden h-12 w-12 shrink-0 place-items-center rounded-xl sm:grid border border-line bg-paper text-accent">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h3 className="font-display text-xl font-medium text-ink">
                        {item.institution}
                      </h3>
                      <span className="font-mono text-xs text-subtle">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-muted">{item.degree}</p>
                    <p className="mt-3 text-sm font-medium text-accent">
                      {item.detail}
                    </p>

                    <div className="mt-5">
                      <p className="mb-2 font-mono text-xs uppercase tracking-[0.15em] text-subtle">
                        Relevant Coursework
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {item.coursework.map((c) => (
                          <li key={c} className="tag">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>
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
