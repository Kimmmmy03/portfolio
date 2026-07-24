import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/resume";

// Each link carries its own brand colour so the icons read as obviously
// clickable, not as muted decoration.
const base =
  "grid h-11 w-11 place-items-center rounded-full border shadow-sm " +
  "transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md " +
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export function SocialLinks({ includeEmail = false }: { includeEmail?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <a
        href={profile.socials.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        title="GitHub"
        className={`${base} border-black/20 bg-[#181717] text-white hover:bg-black focus-visible:outline-[#181717]`}
      >
        <Github className="h-5 w-5" />
      </a>
      <a
        href={profile.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        title="LinkedIn"
        className={`${base} border-[#0A66C2]/30 bg-[#0A66C2] text-white hover:bg-[#004182] focus-visible:outline-[#0A66C2]`}
      >
        <Linkedin className="h-5 w-5" />
      </a>
      {includeEmail ? (
        <a
          href={`mailto:${profile.email}`}
          aria-label="Send an email"
          title="Email"
          className={`${base} border-accent/30 bg-accent text-paper hover:brightness-110 focus-visible:outline-accent`}
        >
          <Mail className="h-5 w-5" />
        </a>
      ) : null}
    </div>
  );
}
