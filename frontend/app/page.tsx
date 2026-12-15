import type { Metadata } from "next";
import { getAllProjects, type ProjectData } from "@/lib/projects";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicePillarsSection } from "@/components/home/ServicePillarsSection";
import { VerifiedWorkSection } from "@/components/home/VerifiedWorkSection";
import { OpenSourceSection } from "@/components/home/OpenSourceSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { ContactSection } from "@/components/home/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://alexseif.com",
  },
};

export const dynamic = "force-dynamic";

const FLAGSHIP_ENTERPRISE_SLUGS = [
  "2021-saso",
  "2009-wallety",
  "2020-moi-egypt-traffic",
  "2026-barincairo",
];

const LIVE_SHOWCASE_SLUGS = new Set([
  "2026-ekkairo-modernization",
  "2026-ekalexandria-modernization",
  "2025-nsce",
  "2026-nancyzein",
]);

export default async function HomePage() {
  const allProjects = await getAllProjects();

  const bySlug = new Map(allProjects.map((p) => [p.slug, p]));
  const curatedFlagships = FLAGSHIP_ENTERPRISE_SLUGS.map((slug) =>
    bySlug.get(slug)
  ).filter((p): p is ProjectData => Boolean(p));

  const enterpriseDossiers =
    curatedFlagships.length >= 4
      ? curatedFlagships.slice(0, 4)
      : [
          ...curatedFlagships,
          ...allProjects
            .filter(
              (p) =>
                p.selected &&
                !LIVE_SHOWCASE_SLUGS.has(p.slug) &&
                !curatedFlagships.some((c) => c.slug === p.slug)
            )
            .slice(0, 4 - curatedFlagships.length),
        ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://alexseif.com/#alexseif",
        name: "Alex Seif",
        jobTitle:
          "Software Architect, Technical Partner & Founder of Sandcastle Holdings",
        url: "https://alexseif.com",
        sameAs: [
          "https://github.com/alexseif",
          "https://github.com/sandcastle-holdings",
          "https://linkedin.com/in/alexseif",
        ],
        knowsAbout: [
          "Private AI Knowledge Systems (RAG)",
          "EOI and Proposal Intelligence",
          "Software Architecture",
          "PHP 8 and Symfony",
          "Drupal Enterprise",
          "Moodle LMS and E-Learning",
          "WordPress",
          "Linux, Nginx, and Cloudflare",
          "NGO and Practitioner Technical Partnership",
          "GDPR-Aligned Infrastructure",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://alexseif.com/#sandcastle-holdings",
        name: "Sandcastle Holdings LLC",
        identifier: "CR #62661",
        taxID: "783-874-197",
        url: "https://alexseif.com/services",
        founder: { "@id": "https://alexseif.com/#alexseif" },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="min-h-screen bg-background overflow-x-hidden blueprint-grid">
        <HeroSection />
        <ServicePillarsSection />
        <VerifiedWorkSection
          enterpriseDossiers={enterpriseDossiers}
          totalDossierCount={allProjects.length}
        />
        <OpenSourceSection />
        <HowWeWorkSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
