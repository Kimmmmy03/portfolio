import { profile } from "@/data/resume";
import { SocialLinks } from "../SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="container-content flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-semibold">
            Akmal<span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-sm text-subtle">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:items-end">
          <SocialLinks includeEmail />
          <p className="font-mono text-[0.7rem] text-subtle">
            Built with Next.js, TypeScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
