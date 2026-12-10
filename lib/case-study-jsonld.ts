import { apps, sideProjects, sites } from "@/app/_landing/home/data";
import { SiteConfig } from "@/site.config";

// JSON-LD des fiches /works/* : page d'étude de cas + fil d'Ariane,
// construit depuis la même source que /works (app/_landing/home/data.ts).
// Aucun résultat chiffré ni avis dans le balisage.
export function caseStudyJsonLd(path: string, projectTitle: string, pageName: string) {
  const pageUrl = `${SiteConfig.prodUrl}${path}`;
  const creator = { "@type": "Organization", "@id": `${SiteConfig.prodUrl}/#organization`, name: "Code Celeste" };
  const site = sites.find((s) => s.title === projectTitle);
  const app = apps.find((a) => a.title === projectTitle);
  const side = sideProjects.find((p) => p.title === projectTitle);

  const about = site
    ? { "@type": "WebSite", name: site.title, description: site.activity, url: site.url, creator }
    : app
      ? {
          "@type": "MobileApplication",
          name: app.title,
          description: app.description,
          url: app.url,
          operatingSystem: app.stores.includes("Google Play") ? "iOS, Android" : "iOS",
          creator,
        }
      : side
        ? { "@type": "MobileApplication", name: side.title, description: side.description, url: side.url, creator }
        : undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: pageName,
        inLanguage: "fr-FR",
        isPartOf: { "@type": "WebSite", "@id": `${SiteConfig.prodUrl}/#website`, url: `${SiteConfig.prodUrl}/`, name: "Code Celeste" },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        ...(about ? { about } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: SiteConfig.prodUrl },
          { "@type": "ListItem", position: 2, name: "Réalisations", item: `${SiteConfig.prodUrl}/works` },
          { "@type": "ListItem", position: 3, name: projectTitle, item: pageUrl },
        ],
      },
    ],
  };
}

// Apps clientes affichées sur la page service mobile, depuis data.ts.
export function clientAppsJsonLd(path: string) {
  const pageUrl = `${SiteConfig.prodUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${pageUrl}#apps`,
    name: "Applications mobiles clientes publiées par Code Celeste",
    numberOfItems: apps.length,
    itemListElement: apps.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "MobileApplication",
        name: a.title,
        description: a.description,
        url: a.url,
        image: a.screens.map((s) => `${SiteConfig.prodUrl}${s.src}`),
        operatingSystem: a.stores.includes("Google Play") ? "iOS, Android" : "iOS",
        creator: { "@type": "Organization", "@id": `${SiteConfig.prodUrl}/#organization`, name: "Code Celeste" },
      },
    })),
  };
}

export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Fil d'Ariane des pages de service : reprend le fil visible « Accueil / <page> ».
export function serviceBreadcrumbJsonLd(path: string, name: string) {
  const pageUrl = `${SiteConfig.prodUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SiteConfig.prodUrl },
      { "@type": "ListItem", position: 2, name, item: pageUrl },
    ],
  };
}
