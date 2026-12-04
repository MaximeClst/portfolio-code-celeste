import { ChevronRight } from "lucide-react";
import Link from "next/link";

// Fil d'Ariane visible des fiches /works/* : reprend exactement le
// BreadcrumbList du JSON-LD (lib/case-study-jsonld.ts).
export function CaseStudyBreadcrumb({ projectTitle }: { projectTitle: string }) {
  return (
    <nav aria-label="Fil d'Ariane" className="mx-auto mt-8 mb-10 max-w-4xl">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        <li>
          <Link href="/" className="hover:text-foreground transition-colors">
            Accueil
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="size-4" />
        </li>
        <li>
          <Link href="/works" className="hover:text-foreground transition-colors">
            Réalisations
          </Link>
        </li>
        <li aria-hidden="true">
          <ChevronRight className="size-4" />
        </li>
        <li aria-current="page" className="text-foreground">
          {projectTitle}
        </li>
      </ol>
    </nav>
  );
}

// Lien contextuel vers la page de service correspondante.
export function CaseStudyServiceLink({ kind }: { kind: "site" | "app" }) {
  const target =
    kind === "site"
      ? { href: "/creation-site-web-artisan-reunion", label: "Création de site web pour artisans à La Réunion" }
      : { href: "/application-mobile-reunion", label: "Développement d'application mobile à La Réunion" };
  return (
    <p className="mt-8 text-center text-muted-foreground">
      Un projet similaire ? Voir l'offre{" "}
      <Link href={target.href} className="text-violet-300 underline underline-offset-2 hover:text-foreground">
        {target.label}
      </Link>
      .
    </p>
  );
}
