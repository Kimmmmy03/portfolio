import { skillGroups } from "@/data/resume";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-t border-line py-14 sm:py-28">
      <div className="container-content">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="Tools I build with"
          description="A working toolkit across languages, frameworks, applied AI, cloud, and engineering practice."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-card p-6 transition-colors hover:border-accent/30">
                <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-subtle">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
