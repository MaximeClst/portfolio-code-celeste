import { B2B_NOTICE, NOT_INCLUDED, PRICING_SUMMARY, VAT_NOTICE } from "../_landing/home/offer";

// FAQ visible de la page artisan : partagée avec le JSON-LD FAQPage et /llms.txt.
export const faq = [
  { q: "Un site remplace-t-il ma page Facebook ?", a: "Les deux peuvent se compléter. Votre site rassemble vos prestations, vos réalisations et vos coordonnées à une adresse que vous pouvez partager sur vos réseaux sociaux, vos cartes et vos devis." },
  { q: "Quel budget prévoir ?", a: `${PRICING_SUMMARY} ${NOT_INCLUDED} ${VAT_NOTICE}. ${B2B_NOTICE}.` },
  { q: "Mon site sera-t-il premier sur Google ?", a: "Aucune position n’est garantie. Un contenu précis sur votre métier, des réalisations réelles et une zone d’intervention claire donnent des informations utiles aux visiteurs. Le référencement se suit après publication, notamment avec Google Search Console." },
  { q: "Par où commencer ?", a: "Ouvrez l’estimation ci-dessous, indiquez votre activité et votre objectif. Le parcours permet de préparer votre demande puis d’échanger sur le projet, avant de fixer son périmètre." },
];
