import type { Metadata } from "next";
import {
  getAllProjects,
  getAllClients,
  resolveLogoUrl,
  type ProjectData,
} from "@/lib/projects";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/home/HeroSection";
import {
  ClientLogosSection,
  type TrustLogoItem,
} from "@/components/home/ClientLogosSection";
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
  "2026-wordpress-optimize",
]);

function cleanEntityLabel(raw: string): string {
  return raw.replace(/\s*\(via [^)]+\)\s*/gi, "").trim();
}

export default async function HomePage() {
  const [allProjects, allClients] = await Promise.all([
    getAllProjects(),
    getAllClients(),
  ]);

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

  const logoBySlug: Record<string, string> = {};
  for (const project of allProjects) {
    if (project.logo) {
      logoBySlug[project.slug] = project.logo;
    }
  }

  const seenLogos = new Set<string>();
  const trustLogos: TrustLogoItem[] = [];

  for (const project of allProjects) {
    if (!project.logo || seenLogos.has(project.logo)) continue;
    seenLogos.add(project.logo);
    trustLogos.push({
      name: cleanEntityLabel(project.client_name || project.title),
      logo: project.logo,
      href: `/case-studies/${project.slug}`,
    });
  }

  const oliviaLogo = resolveLogoUrl("oliviatawadros.png");
  if (oliviaLogo && !seenLogos.has(oliviaLogo)) {
    seenLogos.add(oliviaLogo);
    trustLogos.push({
      name: "Olivia Tawadros Coaching",
      logo: oliviaLogo,
      href: "https://oliviatawadroscoaching.com",
      external: true,
    });
  }

  for (const client of allClients) {
    if (!client.logo || seenLogos.has(client.logo)) continue;
    seenLogos.add(client.logo);
    trustLogos.push({
      name: client.name,
      logo: client.logo,
      href: client.website || "/case-studies",
      external: Boolean(client.website),
    });
  }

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
        <ClientLogosSection trustLogos={trustLogos} />
        <ServicePillarsSection />
        <VerifiedWorkSection
          enterpriseDossiers={enterpriseDossiers}
          totalDossierCount={allProjects.length}
          logoBySlug={logoBySlug}
          oliviaLogo={oliviaLogo}
        />
        <OpenSourceSection />
        <HowWeWorkSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
