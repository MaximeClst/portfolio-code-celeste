import Link from "next/link";

import { pageMetadata } from "@/lib/seo";
import { SiteConfig } from "@/site.config";
import { ContactCTA, PageTopBar } from "../_landing/home/ContactCTA";
import { apps, sites } from "../_landing/home/data";
import { AppCard, SiteCard } from "../_landing/home/Realisations";
import { Eyebrow, HomeFooter, SideProjects } from "../_landing/home/Sections";

export const metadata = pageMetadata("Réalisations web et mobiles | Code Celeste, La Réunion", "Sites web et applications mobiles réalisés à La Réunion par Code Celeste : SCMOI, L2KJ Services, O'Milles Déco, Smart Power System, Z'Happyro…", "/works");

const worksUrl = `${SiteConfig.prodUrl}/works`;
const creator = { "@type": "Organization", "@id": `${SiteConfig.prodUrl}/#organization`, name: "Code Celeste" };

// Liste des réalisations en données structurées, depuis la même source que la page.
const worksJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${worksUrl}#page`,
  url: worksUrl,
  name: "Réalisations web et mobiles de Code Celeste",
  inLanguage: "fr-FR",
  isPartOf: { "@type": "WebSite", "@id": `${SiteConfig.prodUrl}/#website`, url: `${SiteConfig.prodUrl}/`, name: "Code Celeste" },
  about: { "@type": "Place", name: "La Réunion" },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: sites.length + apps.length,
    itemListElement: [
      ...sites.map((s) => ({
        "@type": "WebSite",
        name: s.title,
        description: s.activity,
        url: s.url,
        ...(s.caseStudy ? { subjectOf: { "@type": "WebPage", url: `${SiteConfig.prodUrl}${s.caseStudy}` } } : {}),
        creator,
      })),
      ...apps.map((a) => ({
        "@type": "MobileApplication",
        name: a.title,
        description: a.description,
        url: a.url,
        operatingSystem: a.stores.includes("Google Play") ? "iOS, Android" : "iOS",
        creator,
      })),
    ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
  },
};

export default function WorksPage() {
  return (
    <main className="relative min-h-dvh bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 h-[70vh] bg-[radial-gradient(ellipse_at_top,hsl(var(--brand)/0.18),transparent_60%)]"
      />

      <PageTopBar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(worksJsonLd).replace(/</g, "\\u003c") }} />

      <div className="relative mx-auto max-w-5xl space-y-20 px-4 py-12 sm:px-6 lg:py-16">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Toutes mes{" "}
            <span className="font-serif font-normal italic text-violet-300">
              réalisations
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground">
            {sites.length} sites et {apps.length} applications mis en ligne pour
            des entreprises de La Réunion.
          </p>
        </div>

        <section>
          <Eyebrow as="h2">Sites web</Eyebrow>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sites.map((s) => (
              <SiteCard key={s.title} site={s} />
            ))}
          </div>
        </section>

        <section>
          <Eyebrow as="h2">Applications mobiles</Eyebrow>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {apps.map((a) => (
              <AppCard key={a.title} app={a} />
            ))}
          </div>
          <p className="mt-5 text-sm"><Link href="/application-mobile-reunion" className="text-violet-300 hover:text-foreground">Développement d’application mobile à La Réunion : prix, étapes et FAQ</Link></p>
        </section>

        <SideProjects />
        <ContactCTA />
        <HomeFooter />
      </div>
    </main>
  );
}
