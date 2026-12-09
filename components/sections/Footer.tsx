import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { availability, navSections, profile } from "@/data/resume";

const contactLinks = [
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: "LinkedIn", href: profile.socials.linkedin, Icon: Linkedin, external: true },
  { label: "GitHub", href: profile.socials.github, Icon: Github, external: true },
];

const linkClass =
  "inline-flex items-center gap-2 py-1.5 text-sm text-muted transition-colors hover:text-accent focus-visible:text-accent";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-card/40">
      <div className="container-content pt-12 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div>
            <a href="#top" className="font-display text-2xl font-semibold tracking-tight">
              Akmal<span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {profile.role} building full-stack, mobile and applied-AI systems.
              Based in {profile.location.split(",")[0]}, Malaysia.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald2/30 bg-emerald2/10 px-3 py-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald2" />
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald2">
                {availability.short}
              </span>
            </div>
          </div>

          {/* link columns: side by side on phones too */}
          <div className="grid grid-cols-2 gap-6 lg:contents">
            <nav aria-label="Footer">
              <h2 className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                Explore
              </h2>
              <ul>
                {navSections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className={linkClass}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                Connect
              </h2>
              <ul>
                {contactLinks.map(({ label, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className={linkClass}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {label}
                      {external ? <ArrowUpRight className="h-3 w-3 opacity-60" /> : null}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={profile.resumePath}
                    download={profile.resumeDownloadName}
                    className={linkClass}
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    Resume
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="min-w-0">
            <p className="text-xs text-subtle">
              © {year} {profile.shortName}
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-subtle/80">
              Built with Next.js &amp; Tailwind
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
