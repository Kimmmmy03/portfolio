import { Trophy } from "lucide-react";
import { achievements, involvement } from "@/data/resume";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

const levelColor: Record<string, string> = {
  International: "text-accent border-accent/30 bg-accent/10",
  National: "text-emerald2 border-emerald2/30 bg-emerald2/10",
};

export function Awards() {
  return (
    <section id="awards" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="container-content">
        <SectionHeading
          index="06"
          eyebrow="Achievements"
          title="Awards & recognition"
          description="Hackathon placements, scholarships, and certifications earned along the way."
        />

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          <ul className="space-y-3">
            {achievements.map((a, i) => (
              <Reveal key={a.title} delay={(i % 4) * 0.05} as="li">
                <div className="flex items-center gap-4 rounded-xl border border-line bg-card p-4 transition-colors hover:border-accent/30">
                  <Trophy className="h-5 w-5 shrink-0 text-accent" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-ink">{a.title}</p>
                  </div>
                  <span
                    className={`hidden shrink-0 rounded-full border px-2.5 py-0.5 text-[0.68rem] font-medium sm:inline-block ${
                      levelColor[a.level] ?? "text-subtle border-line bg-paper"
                    }`}
                  >
                    {a.level}
                  </span>
                  <span className="w-14 shrink-0 text-right font-mono text-xs text-subtle">
                    {a.year}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>

          {/* Leadership / involvement */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-line bg-card p-6">
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Leadership & Involvement
              </h3>
              <ol className="relative space-y-6 border-l border-line pl-6">
                {involvement.map((item) => (
                  <li key={item.role} className="relative">
                    <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper" />
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-medium text-ink">{item.role}</p>
                      <span className="font-mono text-[0.68rem] text-subtle">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted">{item.organization}</p>
                    {item.detail ? (
                      <p className="mt-1.5 text-sm text-subtle">{item.detail}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
