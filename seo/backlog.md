# Backlog — ordre qualitatif, données de conversion insuffisantes

## Réalisé au setup, 2026-10-30
- [x] Découverte : sitemap de six URL + robots.txt, auparavant en 404.
- [x] Pertinence des résultats : titres/descriptions uniques, canonicals et métadonnées de partage sur les pages éditoriales et /ads, sans modifier le tunnel.
- [x] Identité et structure : JSON-LD Organization sur / et un seul H1 sur /works.

## Point commercial à confirmer
- /ads promet trois mois de maintenance offerts, contrairement au contexte de l’offre générale. Confirmer si cette campagne reste valable avant harmonisation.

## Prochaines priorités
1. **Suivi d’indexation des huit URL** — inspection du 2026-11-01 : accueil, /works, Budget Copain et mentions légales indexés ; Smart Power System inconnu de Google ; VELORUN détecté non indexé. Aucun blocage technique observé, sitemap récent lu le 30 octobre. Surveiller la découverte sans resoumission répétée ; page artisan détectée non indexée au 2 novembre, sitemap relu avec succès le 1 novembre (sept URL). Page mobile ajoutée le 2 novembre : inspection du 3 novembre « Google ne reconnaît pas cette URL » ; sitemap toujours lu le 1 novembre, sept pages découvertes. Actualisation du 5 novembre : page mobile détectée non indexée, sitemap relu le 4 avec huit URL ; poursuivre sans resoumission.
2. **Résolu le 2026-10-30 — Smart Power System** : activité de coaching confirmée par le propriétaire et le site officiel ; description, domaine, résultats attribués au témoignage et technologie du site harmonisés.
3. **Réalisé le 2026-11-01 — Page service artisan** : /creation-site-web-artisan-reunion, exemple SCMOI, tarif existant, préparation du devis, métadonnées, Service JSON-LD et cinq pages entrantes. Surveiller impressions et demandes qualifiées avant de réécrire.
4. **Réalisé le 2026-11-02 — Page mobile** : /application-mobile-reunion, exemples Budget Copain et Mossly, offres existantes, préparation du devis. Métadonnées, Service JSON-LD, sitemap et six pages entrantes. Suivre les demandes qualifiées plutôt que multiplier les pages proches.
5. **Mesure** — obtenir les métriques Datafast existantes et rapprochement avec les devis/rendez-vous ; ne pas envoyer de leads de test réels, ne pas exposer données personnelles. Comparer les métriques à période équivalente quand l'historique suffit.
6. **Qualité technique** — Nouveau relevé GSC du 5 novembre : groupe mobile LCP 3,0 s à améliorer, trois exemples (accueil, /works, mentions légales), données du 2 novembre antérieures à la refonte. Priorité : mesure de la version actuelle et identification de l’élément LCP avant correction ou validation GSC. La correction de l’ancien hero ci-dessous est historique, son composant ayant été supprimé par la refonte. vérifier images/liens sortants et ancres, performance réelle mobile et coûts des scripts tiers, animations à opacité initiale nulle. **Hero corrigé le 3 novembre** : titre, description, badge et CTA visibles dans le HTML initial, texte inchangé. Animations des sections inférieures conservées. Le temps HTTP n'est pas un score Lighthouse ni des Core Web Vitals.
7. **Pages de preuves** — renforcer la fiche VELORUN et Budget Copain avec captures autorisées et fonctionnalités confirmées ; vérifier les résultats commerciaux déjà affichés avant de les reprendre. Budget Copain : site officiel consulté le 2 novembre confirme saisie, catégories personnalisables et visualisation ; automatisation des catégories et usage quotidien de l’ancienne fiche non corroborés, ne pas les reprendre. Alt « capture » corrigé en « icône ».
8. **Weekly effectué le 2026-11-08 ; prochain le 2026-11-15** — données Search Console positions 8–20, comparaison temporelle valide, diff des sitemaps accessibles et premières observations IA si accès. Ne pas forcer douze changements sans valeur démontrée.
9. **Monthly, au 2026-11-29 au plus tôt** — réviser carte ; choisir un outil utile proche du devis seulement si demande et valeur justifiées ; comparatifs uniquement avec sources datées et sans promesse inventée.

## Décisions à préserver (5 novembre)
- Garder les deux pages de service jusqu’au bilan de début février 2027 ; aucune page « planned » supplémentaire sans accord propriétaire (contexte du 3 novembre).
- Images de partage : six pages sans image explicite corrigées via `lib/seo.ts`, logo carré propriétaire. Pas de modification /ads.


## Priorités actualisées après Weekly du 8 novembre
1. Surveiller les quatre URL sans indexation confirmée : artisan, SPS, VELORUN et mobile. Sitemap réussi, huit découvertes le 8 ; aucun obstacle HTTP ou maillage observé. Le statut mobile varie sans preuve de désindexation ; ne pas resoumettre en boucle.
2. Suivre le LCP réel après la refonte : laboratoire mobile 98 / LCP 0,9 s, CrUX origine 3,0 s sur 28 jours. Ne pas confondre ces mesures ni lancer une validation sans correction documentée.
3. Obtenir une mesure de devis attribués au SEO quand l’accès Datafast sera disponible. HTTP 403 uniquement observé dans l’audit Lighthouse, pas de panne générale démontrée ; intégration inchangée, aucun lead de test envoyé.
4. Visibilité IA : baseline GSC 15 impressions sur l’accueil ; ne remplace pas les observations contrôlées des 25 prompts, toujours non mesurés. Relevé suivant avec la même fenêtre si possible.
5. Comparaison hebdomadaire : la référence disponible du 25–30 octobre ne fait que six jours ; attendre des fenêtres complètes avant d’en tirer une tendance. Aucune requête acheteur visible en positions 8–20 à renforcer aujourd’hui.


## Complément du 10 novembre — rapport agrégé disponible
- Priorité inchangée : suivre l’exploration des quatre pages artisan, mobile, SPS et VELORUN, toutes listées « Détectée, actuellement non indexée » dans les données du 6 novembre. Aucun obstacle technique identifié ; ne pas confondre ce relevé agrégé avec une inspection individuelle actuelle.
- Trois anciennes 404 hors maillage/sitemap (deux polices, `/lander`) : ne pas reconstruire ces ressources ni rediriger arbitrairement vers l’accueil. Réexaminer seulement si un lien actif ou un usage légitime est identifié.
- Variantes de domaine : destinations correctes. HTTP+www utilise deux sauts ; faible priorité, configuration d’hébergement inchangée. Les liens internes utilisent déjà HTTPS sans www.


## Priorités après Weekly du 15 novembre
1. Artisan/mobile : tests en direct réussis et demandes d’indexation acceptées le 15. Suivre leur exploration au prochain passage, sans répéter les demandes ni renvoyer le sitemap ; ne pas annoncer d’indexation effective avant confirmation.
2. SPS/VELORUN : respectivement inconnue et détectée non indexée lors des inspections du 15 ; pas de blocage HTTP/canonical/maillage trouvé, ne pas inventer la cause.
3. Mesure commerciale : fenêtres complètes de sept jours désormais comparables, 2 clics / 31 impressions dans chacune. Aucune requête acheteur en position 8–20 ; aucune réécriture forcée ni quota de douze modifications sans valeur.
4. Concurrence : article IA/TPE-PME WEBANANAS identifié, aucun gain de requêtes connu ni contenu propriétaire distinct à opposer ; pas de nouvelle page ajoutée au backlog.
5. Mesure Datafast et grille IA restent indisponibles/non mesurées ; CWV à suivre. Prochain Weekly 22 novembre, Monthly 29 novembre.


## Priorités actualisées le 16 novembre — indexation commerciale confirmée
1. **Artisan/mobile indexées** lors des inspections actuelles, explorées le 15 au soir. Ne plus demander leur indexation par routine. Suivre leurs impressions/requêtes commerciales puis leurs devis attribués au SEO ; aucun classement commercial encore établi.
2. SPS/VELORUN : restent sans indexation confirmée selon les inspections du 15, non renouvelées aujourd’hui. Réexaminer au prochain suivi utile sans leur attribuer la progression des services.
3. Rapport agrégé du 13 encore en retard sur les explorations du 15 : ne pas confondre ce total de quatre avec le statut individuel actuel. Sitemap réussi, pas de renvoi malgré le détail temporaire de la page artisan.
4. Préserver les pages jusqu’au bilan de février et les offres. Weekly 22 novembre / Monthly 29 ; mesures Datafast et volumes restent manquantes.

## Actualisation du 20 novembre
- Première requête commerciale locale visible : « développeur web la réunion », accueil, une impression sans clic, position moyenne 2. Suivre sa répétition et les clics au Weekly du 22 ; ne pas réécrire l’accueil ni annoncer une position durable sur un seul signal.
- Le rapport agrégé daté du 16 recense désormais les six pages indexées, dont les deux services. La nouvelle exclusion canonique concerne une variante de suivi AppAgg/UTM de l’accueil ; pas de correction nécessaire pour cette variante. Les autres exemples d’exclusion n’ont pas été renouvelés aujourd’hui.

## Actualisation du 26 novembre
1. **À corriger par Maxime** : avis « Severin Emmanuel » affiche « [Activité de Severin Emmanuel] » en production (accueil, page artisan, /ads). Activité à fournir ou ligne à masquer — non modifié (texte client).
2. Weekly du 26 incomplet : Search Console, 25 prompts IA et diff concurrents non faits (Chrome injoignable). À reprendre au prochain run, avec inspection de /politique-de-confidentialite (/llms.txt est un fichier texte, pas d’inspection nécessaire).
3. ~~Données structurées `offers` page artisan~~ — **fait le 27/11** (`22a58bf`).
4. page_checks : premières images en lazy-load sur 8 pages (probablement logo d'en-tête), méta description trop longue sur /works, contenu mince sur les trois fiches /works/* (déjà connu, item « Pages de preuves »).
5. /noel : page temporaire (concours jusqu'au 6/12, gagnant le 15/12) — la laisser hors sitemap ; après le concours, décider avec Maxime noindex ou conservation.

## Actualisation du 27 novembre
1. Search Console : la propriété est accessible via `/u/2/` (compte pro) ; `authuser=1` ouvre un compte sans accès.
2. Suivre l'indexation de /politique-de-confidentialite (demandée le 27) — ne pas redemander avant une semaine.
3. Prochain gain concret : premières images en lazy-load (8 pages) puis méta description /works (> 160 car.).
4. Placeholder « [Activité de Severin Emmanuel] » toujours en production (`offer.ts` l. 168) — attend Maxime.

## Actualisation du 28 novembre
1. ~~Premières images en lazy-load + méta /works~~ — **fait le 28/11** (`8c7413c`).
2. /works : page_checks signale un saut de niveau de titre (heading-level-skip) — vérifier la hiérarchie H1 → H2 → H3 des cartes.
3. Fiches /works/* minces (< 200 mots) — reste l'item « Pages de preuves », attend captures/faits confirmés par Maxime.
4. Placeholder « [Activité de Severin Emmanuel] » toujours en production — attend Maxime. Monthly le 29.

## Actualisation du 29 novembre
1. ~~Heading-level-skip /works + artisan~~ — **fait le 29/11** (`63afff3`).
2. **Weekly en retard** (dernier complet le 15/11) : 25 prompts IA, diff concurrents, /seo technical, /seo local, /seo geo — à faire au prochain run.
3. **Monthly restant** : /seo audit, /seo cluster sur « création site web La Réunion », /seo sxo page artisan ; pas de nouvelle page sans accord de Maxime (décision du 3/11).
4. /politique-de-confidentialite indexée le 29/11 — clos.
5. Placeholder « [Activité de Severin Emmanuel] » toujours en production — attend Maxime. Fiches /works/* minces — attend captures/faits.

## Actualisation du 30 novembre
1. ~~Offres dans le JSON-LD de la page mobile~~ — **fait le 30/11** (`1969303`).
2. **Weekly en retard** (dernier complet le 15/11) : 25 prompts IA, diff concurrents, /seo technical, /seo local, /seo geo — priorité du prochain run.
3. Index : 7 indexées / 7 non indexées (2 détectées non indexées — probablement SPS/VELORUN, à confirmer par inspection).
4. Idée suivante : JSON-LD sur /works (CollectionPage/ItemList des réalisations) — sans nouvelle page.
5. Placeholder Severin Emmanuel et fiches /works/* minces — attendent Maxime.

## Actualisation du 1er décembre
1. ~~Fait B2B/SIRET dans llms.txt + JSON-LD artisan~~ — **fait le 1/12** (`10661d6`).
2. **Weekly en retard de deux semaines** : 25 prompts IA, diff concurrents, /seo technical, /seo local, /seo geo — à faire en premier au prochain run.
3. SPS confirmée « Détectée, actuellement non indexée » (jamais explorée) : cause probable contenu mince. Étoffer SPS/VELORUN/Budget Copain avec faits/captures validés par Maxime — seul levier d'indexation identifié.
4. JSON-LD /works (CollectionPage/ItemList) — toujours candidat, sans nouvelle page.
5. Placeholder « [Activité de Severin Emmanuel] » — attend Maxime.

## Actualisation du 2 décembre
1. ~~JSON-LD /works (CollectionPage/ItemList)~~ — **fait le 2/12** (`9e06c8d`).
2. **Propriété du site (offre Site Péi Zéro Avance)** : WEBANANAS publie « propriété site internet ». Si Maxime confirme à qui appartiennent site et domaine (pendant et après les 12 mois), l'écrire en clair sur la page artisan + llms.txt + FAQ — requête d'acheteur, citable par les IA.
3. VELORUN « Google ne reconnaît pas cette URL », SPS détectée non indexée : étoffer avec faits/captures de Maxime (seul levier).
4. Weekly restant : 25 prompts IA (outil de suivi IA à connecter), /seo technical/local/geo. Monthly restant : audit, cluster, sxo.
5. Placeholder « [Activité de Severin Emmanuel] » — attend Maxime.

## Actualisation du 3 décembre
1. ~~JSON-LD fil d'Ariane + étude de cas sur /works/*~~ — **fait le 3/12** (`80ba206`).
2. SPS/VELORUN : indexation demandée le 3/12 — ne pas redemander avant le 10/12. Le vrai levier reste le contenu (faits/captures de Maxime).
3. Propriété du site (offre Site Péi Zéro Avance) — attend la confirmation de Maxime.
4. Weekly restant : /seo technical, /seo local, /seo geo, 25 prompts IA (outil de suivi IA non connecté). Monthly restant : audit, cluster, sxo.
5. Idée suivante sans nouvelle page : `subjectOf` vers /works/budget-copain dans l'ItemList de /works (Budget Copain est un side project, pas dans `apps`) ; fil d'Ariane visible sur les fiches.
6. Placeholder « [Activité de Severin Emmanuel] » — attend Maxime.

## Actualisation du 4 décembre
1. ~~Fil d'Ariane visible + lien service sur /works/*~~ — **fait le 4/12** (`9bed37c`).
2. **JSON-LD local** : Organization → ProfessionalService avec `address`/`telephone`/`logo` (données déjà publiques sur /mentions-legales) — **attend l'accord de Maxime** (adresse de domicile ?). Sinon `areaServed` La Réunion + `logo` seulement (faisable sans accord).
3. **Marque** : unifier « Code Celeste » / « Code Céleste » dans JSON-LD, footer, titles — attend l'orthographe officielle de Maxime.
4. H1 accueil « Maxime Céleste » sans mot-clé : proposer à Maxime (texte visible du hero, ne pas modifier sans accord).
5. Bas : alt descriptif sur la capture centrale zhappyro/pitona (`Realisations.tsx:116,131`) ; og:image par page service ; en-têtes de sécurité dans `next.config.ts`.
6. SPS/VELORUN : pas de nouvelle demande d'indexation avant le 10/12. Weekly restant : 25 prompts IA, diff concurrents. Monthly restant : audit, cluster, sxo.
7. Placeholder « [Activité de Severin Emmanuel] » — attend Maxime.

## Actualisation du 5 décembre
1. ~~`logo` + `legalName` + `founder` dans l'Organization~~ — **fait le 5/12** (`b064643`). `areaServed` était déjà présent. Adresse/téléphone (ProfessionalService) attendent toujours l'accord de Maxime.
2. **« application mobile la réunion »** : 2 imp., position 31,5 (28 j). Page cible /application-mobile-reunion. Prochain levier sans nouvelle page : vérifier que la requête exacte figure dans title/H1/premier paragraphe et ajouter un lien interne à ancre exacte depuis l'accueil — vérifier le texte visible avec Maxime si modification du hero.
3. Bas : alt descriptif capture centrale zhappyro/pitona (`Realisations.tsx:116,131`) ; og:image par page service ; en-têtes de sécurité.
4. Marque, H1 accueil, Severin Emmanuel, fiches /works/* minces — attendent Maxime. SPS/VELORUN : pas de demande avant le 10/12. Weekly suivant le 11/12.

## Actualisation du 7 décembre
1. ~~Lien accueil → page mobile, BreadcrumbList des pages service, apps clientes dans llms.txt~~ — **fait le 7/12** (`410a426`). Suivre « application mobile la réunion » (pos. 31,5 avant publication). Accueil, artisan, mobile : pas de nouvelle demande d'indexation avant le 14/12 sans modification.
2. ~~Placeholder Severin Emmanuel~~ — **fait le 7/12** : « Entrepreneur tous corps d'état » (fourni par Maxime).
3. /noel : bandeau remplacé par « Inscriptions closes », règlement conservé à la demande de Maxime (choix de 3 finalistes, vidéo du gagnant le 15/12). Après le 15/12 : lui demander le texte final, puis noindex ou conservation.
4. Les neuf URL du sitemap sont indexées (rapport GSC du 4/12), SPS et VELORUN compris.
5. Marque, H1 accueil, adresse/téléphone du balisage — attendent Maxime. Weekly suivant le 11/12.

## Actualisation du 8 décembre
1. ~~Alt des captures Z'Happyro/Pitona + JSON-LD ItemList des apps sur la page mobile~~ — **fait le 8/12** (`eb137bc`). Mobile et /works : pas de nouvelle demande d'indexation avant le 15/12 sans modification.
2. Bas : og:image par page service ; en-têtes de sécurité dans `next.config.ts`.
3. Marque, H1 accueil, adresse/téléphone du balisage — attendent Maxime. /noel : texte final après le 15/12. Weekly suivant le 11/12.

## Actualisation du 9 décembre
1. ~~Entité WebSite + `isPartOf` relié~~ — **fait le 9/12** (`a8fbdef`). Accueil : pas de nouvelle demande d'indexation avant le 16/12 sans modification.
2. Bas : og:image par page service (décision de visuel à prendre avec Maxime) ; en-têtes de sécurité dans `next.config.ts` (hors SEO strict, accord à demander).
3. Outil axe local à prévoir (axe-core est dans node_modules) : l'injection par CDN est refusée dans le navigateur.
4. Marque, H1 accueil, adresse/téléphone du balisage — attendent Maxime. /noel : texte final après le 15/12. Weekly le 11/12.

## Actualisation du 10 décembre
1. ~~FAQPage JSON-LD page artisan~~ — **fait le 10/12** (`e389676`). Artisan : pas de nouvelle demande d'indexation avant le 17/12 sans modification.
2. ~~Outil axe local~~ — **fait le 10/12** : `seo/scripts/axe_check.py`.
3. Idée suivante : section FAQ visible sur /application-mobile-reunion (+ FAQPage), réponses limitées aux faits publiés (MVP 2 000 €, 7 jours, 120 €/mois, app complète sur devis, apps clientes) — texte visible, à soumettre à Maxime si une réponse dépasse ces faits.
4. Bas : og:image par page service (visuel à décider avec Maxime) ; en-têtes de sécurité (accord à demander).
5. Marque, H1 accueil, adresse/téléphone du balisage — attendent Maxime. /noel : texte final après le 15/12. Weekly demain 11/12.

## Complément du 10 décembre (après réponses de Maxime)
1. ~~Marque~~ — **fait le 10/12** : graphie officielle « Code Celeste », sans accent (`25ac35b`, `2392a51`). Ne plus écrire « Code Céleste » ; « Maxime Céleste » (nom de personne) garde l'accent.
2. ~~Adresse/téléphone dans le JSON-LD~~ — **fait le 10/12** (`ceeaa78`), accord de Maxime : ProfessionalService + PostalAddress + téléphone, aussi dans /llms.txt. Garder NAP identique partout (mentions légales, fiche Google, annuaires).
3. Accueil : pas de nouvelle demande d'indexation avant le 17/12 sans modification.

## Actualisation du 11 décembre
1. ~~FAQ visible + FAQPage sur /application-mobile-reunion~~ — **fait le 11/12** (`7d17e2a`).
2. **Indexation à demander** pour /application-mobile-reunion dès que Search Console est de nouveau accessible (reconnexion Google du compte /u/2 requise — à faire par Maxime).
3. WEBANANAS publie 6 nouvelles réalisations (Cap ou pas cap 974, Laura Larivière, Mascarel Conciergerie, Roches Noires, Salty Agency, Zartist) : leur levier est le volume de preuves. Le nôtre reste d'étoffer SPS/VELORUN/Budget Copain (contenu mince) avec faits/captures de Maxime.
4. Weekly restant : /seo technical, /seo local, /seo geo, 25 prompts IA (outil non connecté), chiffres GSC.
5. Bas : og:image par page service (visuel à décider) ; en-têtes de sécurité (accord à demander). /noel : texte final après le 15/12. Prochain Weekly le 18/12.

## Actualisation du 12 décembre
1. ~~FAQ des pages service dans /llms.txt + ancre #faq artisan~~ — **fait le 12/12** (`6a6e474`), source unique `app/*/faq.ts`.
2. **Indexation à demander** dès que Search Console est accessible : /application-mobile-reunion et /creation-site-web-artisan-reunion (reconnexion du compte /u/2 par Maxime).
3. Bas : og:image par page service (visuel à décider) ; en-têtes de sécurité (accord à demander). /noel : texte final après le 15/12. Weekly le 18/12 (technical, local, geo, prompts IA).

## Actualisation du 13 décembre
1. ~~`@id` des Service + `hasOfferCatalog` de l'Organization~~ — **fait le 13/12** (`1f8b03d`).
2. **Indexation à demander** dès que Search Console est accessible : accueil, /application-mobile-reunion, /creation-site-web-artisan-reunion (reconnexion du compte /u/2 par Maxime).
3. Bas : og:image par page service (visuel à décider) ; en-têtes de sécurité (accord à demander). /noel : texte final après le 15/12. Weekly le 18/12 (technical, local, geo, prompts IA).

## Actualisation du 14 décembre
1. ~~Fiche Budget Copain quasi orpheline~~ — **fait le 14/12** (`f837856`) : liée depuis l'accueil et /works.
2. **Indexation à demander** dès que Search Console est accessible : accueil, /works, /application-mobile-reunion, /creation-site-web-artisan-reunion (reconnexion du compte /u/2 par Maxime).
3. Bas : og:image par page service (visuel à décider) ; en-têtes de sécurité (accord à demander). /noel : texte final après le 15/12 (noindex ou conservation). Weekly le 18/12 (technical, local, geo, prompts IA).

## Actualisation du 17 décembre
1. ~~Étoffer /application-mobile-reunion~~ — **fait le 17/12** (`fc230c8`). Ne pas reprendre cette page jeudi prochain ; mesurer l'effet d'abord.
2. ~~Indexation à demander (accueil, /works, mobile, artisan)~~ — **demandée le 17/12**.
3. **« prix site vitrine La Réunion »** : absent des 20 premiers, aucune page dédiée. Page à créer si Maxime donne son accord (décision du 3/11).
4. **« création site internet La Réunion »** : absent des 20 premiers, aucune page ne la vise clairement (l'accueil vise web + applications). À travailler jeudi 24/12 si la page prix n'est pas autorisée.
5. « développeur web la réunion » : résultats dominés par des offres d'emploi ; proposer de la remplacer au Monthly.
6. Lundi 21/12 : Weekly (technical, local, geo, hors-site.md), relevé treg si crédit rechargé, URL en 404 vue dans Search Console à identifier. /noel : texte final après le 15/12.

## Actualisation du 21 décembre
1. **Jeudi 24/12 — « création site web artisan La Réunion » (13e, seule requête en 11-30)**, page /creation-site-web-artisan-reunion :
   - FAQ : renommer « Quel budget prévoir ? » en « Combien coûte un site vitrine pour artisan à La Réunion ? » et citer l'offre et le lieu dès la première phrase (`faq.ts`, aussi repris par FAQPage et /llms.txt) ;
   - relire les premiers résultats (reunionwebdesign.com, vistalid.fr, vizion.re/site-internet-artisan-reunion) et ajouter ce qui manque, faits réels seulement ;
   - liens internes descriptifs depuis l'accueil et les fiches /works.
2. **« prix site vitrine La Réunion »** (absent du top 30) : alba.re, vizion.re, mediated.fr et soyoo.re ont une page dédiée ou un prix dans le titre. Page à créer si Maxime donne son accord.
3. **« création site internet La Réunion »** (absent du top 30) : H1 de l'accueil = « Maxime Céleste » ; aucune page générale ne vise la requête.
4. **SCMOI** : « +20 en 3 mois » contre 20 sur 4 mois dans le graphique (`CaseStudy.tsx`, `data.ts`, `app/ads/page.tsx`). Attendre la réponse de Maxime.
5. Bas : /ads affiche « 0 » dans le HTML serveur pour ses compteurs animés ; 7 cartes de l'accueil ont un aria-label qui ne reprend pas le texte visible ; fiches /works/* courtes (167 à 190 mots) et PNG source lourds (VeloRunFest 1,15 Mo) ; www redirige en 307 au lieu de 308 (réglage Vercel) ; ajouter Facebook aux `sameAs` après confirmation de l'URL ; /noel toujours indexable.
6. ~~404 de Search Console~~ : /mois, URL fantôme, rien à corriger.
7. Prochain Weekly : 28/12.
