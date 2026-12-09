"use client";

import { Award, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/resume";
import { Reveal } from "../Reveal";
import { SectionHeading } from "../SectionHeading";
import SpotlightCard from "../reactbits/SpotlightCard";
import { useTheme } from "../ThemeProvider";

export function Projects() {
  const { theme } = useTheme();

  return (
    <section id="projects" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <div className="container-content">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Things I've built"
          description="Selected projects from hackathons, competitions, and coursework, most shipped end-to-end under deadline."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={(i % 2) * 0.08}
              as="article"
              className="h-full"
            >
              <SpotlightCard
                theme={theme}
                spotlightColor={theme === "dark" ? "#2dd4bf" : "#0f766e"}
                intensity={0.18}
                borderGlow={0.8}
                // Match the site's own card surface and border tokens.
                style={
                  {
                    "--spotlight-card-surface": "rgb(var(--card))",
                    "--spotlight-card-border": "rgb(var(--line))",
                  } as React.CSSProperties
                }
                className="group flex h-full flex-col !rounded-2xl !p-6 transition-transform duration-300 hover:-translate-y-1 sm:!p-7"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-tight text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-subtle">{project.subtitle}</p>
                  </div>
                  {project.links?.length ? (
                    <div className="flex shrink-0 items-center gap-2">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} · ${link.label}`}
                          className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:text-accent"
                        >
                          {link.label.toLowerCase().includes("github") ? (
                            <Github className="h-4 w-4" />
                          ) : (
                            <ArrowUpRight className="h-4 w-4" />
                          )}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                {project.badge ? (
                  <div className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    <Award className="h-3.5 w-3.5" />
                    {project.badge}
                  </div>
                ) : null}

                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
