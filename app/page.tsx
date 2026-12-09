import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Awards } from "@/components/sections/Awards";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { profile } from "@/data/resume";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://akmal-hakimi.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  url: siteUrl,
  sameAs: [profile.socials.github, profile.socials.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universiti Kuala Lumpur, MIIT",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cyberjaya",
    addressRegion: "Selangor",
    addressCountry: "Malaysia",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
