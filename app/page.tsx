import { pageMetadata } from "@/lib/seo";
import { SiteConfig } from "@/site.config";
import { CaseStudy } from "./_landing/home/CaseStudy";
import { ContactCTA, MobileBar } from "./_landing/home/ContactCTA";
import { KindProvider } from "./_landing/home/KindTabs";
import { Formulas, Guarantees, Suivi } from "./_landing/home/Offers";
import { Profile } from "./_landing/home/Profile";
import { Realisations } from "./_landing/home/Realisations";
import {
  HomeFooter,
  Intro,
  Process,
  Reviews,
  SideProjects,
} from "./_landing/home/Sections";

export const metadata = pageMetadata("Sites web et applications à La Réunion | Code Céleste", "Création de sites web et applications mobiles à La Réunion avec Maxime, développeur indépendant. Découvrez les réalisations et demandez une estimation.", "/");

export default function Home() {
  return (
    <main className="relative min-h-dvh bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
          {
            // Nom du site pour Google (« noms de sites ») : même nom que les titres,
            // variante sans accent en alternateName (les deux graphies sont utilisées).
            "@type": "WebSite",
            "@id": `${SiteConfig.prodUrl}/#website`,
            url: `${SiteConfig.prodUrl}/`,
            name: "Code Céleste",
            alternateName: ["Code Celeste", "code-celeste.com"],
            inLanguage: "fr-FR",
            publisher: { "@id": `${SiteConfig.prodUrl}/#organization` },
          },
          {
          "@type": "Organization",
          "@id": `${SiteConfig.prodUrl}/#organization`,
          name: SiteConfig.title,
          // Raison sociale et fondateur : faits publiés sur /mentions-legales.
          legalName: "Maxime Céleste EI",
          url: SiteConfig.prodUrl,
          logo: {
            "@type": "ImageObject",
            url: `${SiteConfig.prodUrl}/social/code-celeste-logo-v2.png`,
            width: 512,
            height: 512,
          },
          founder: {
            "@type": "Person",
            name: "Maxime Céleste",
            image: `${SiteConfig.prodUrl}/maxime-celeste.webp`,
            sameAs: ["https://x.com/maxime_clst", "https://www.linkedin.com/in/code-celeste/"],
          },
          description: SiteConfig.description,
          email: SiteConfig.email.contact,
          areaServed: { "@type": "AdministrativeArea", name: "La Réunion" },
          sameAs: [
            "https://www.instagram.com/code_celeste/",
            "https://youtube.com/@maximeceleste",
            "https://x.com/maxime_clst",
            "https://www.linkedin.com/in/code-celeste/",
          ],
          },
          ],
        }).replace(/</g, "\\u003c") }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_top,hsl(var(--brand)/0.18),transparent_60%)]"
      />

      <MobileBar />

      <div className="relative mx-auto max-w-[1200px] space-y-20 px-4 py-10 sm:px-6 lg:py-16">
        {/* La colonne profil n'accompagne que l'accroche ; le reste est en pleine largeur. */}
        <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-center lg:gap-14">
          <Profile />
          <Intro />
        </div>

        <KindProvider>
          <Realisations />
        </KindProvider>
        <CaseStudy />
        <Guarantees />
        <Formulas servicePageLink />
        <Suivi />
        <Reviews />
        <Process />
        <SideProjects />
        <ContactCTA />
        <HomeFooter />
      </div>
    </main>
  );
}
