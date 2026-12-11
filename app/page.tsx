import { ExperienceItem } from "@/components/ExperienceItem";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RichText } from "@/components/RichText";
import { Section } from "@/components/Section";
import { SkillGroups } from "@/components/SkillGroups";
import {
  about,
  experience,
  navItems,
  profile,
  siteUrl,
  socialLinks,
} from "@/content/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.role,
  url: siteUrl,
  sameAs: socialLinks.map((link) => link.href),
  address: { "@type": "PostalAddress", addressLocality: "Morelia", addressCountry: "MX" },
};

const [aboutNav, experienceNav, skillsNav] = navItems;

export default function Home() {
  return (
    <div className="relative z-10 min-h-dvh font-sans">
      <script
        type="application/ld+json"
        // Se escapa "<" para que el contenido no pueda cerrar la etiqueta script.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main id="contenido" tabIndex={-1} className="mx-auto max-w-5xl px-6 outline-none md:px-8">
        <Hero />

        <Section id={aboutNav.id} title={aboutNav.label} index={1}>
          <div className="max-w-2xl space-y-5 text-lg">
            {about.map((paragraph) => (
              <p key={paragraph}>
                <RichText text={paragraph} />
              </p>
            ))}
          </div>
        </Section>

        <Section id={experienceNav.id} title={experienceNav.label} index={2}>
          {/* Línea de tiempo vertical. */}
          <ol className="ml-1.5 space-y-12 border-l border-line pl-10" aria-label="Experiencia laboral">
            {experience.map((item, i) => (
              <ExperienceItem key={`${item.company}-${item.role}`} item={item} current={i === 0} />
            ))}
          </ol>
        </Section>

        <Section id={skillsNav.id} title={skillsNav.label} index={3}>
          <SkillGroups />
        </Section>

        <Footer />
      </main>
    </div>
  );
}
