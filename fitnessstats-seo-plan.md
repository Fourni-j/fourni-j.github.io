# FitnessStats : plan SEO (27 décembre 2026)

## Ce que FridgeBuddy nous a appris

Les guides de conservation font 88 % des affichages du site dans Google (39 600 en trois mois), mais environ 0,2 % des gens cliquent, et **les installations n'ont pas augmenté de façon mesurable** : 2,3 % des premiers téléchargements viennent du web (30 sur 1 319, du 3 novembre au 12 décembre), contre 2,4 % avant. Les pages qui parlent du produit font la moitié des clics, avec 2,3 à 3 % de taux de clic.

Donc ici : peu de pages, chacune sur une recherche où l'app est la réponse. Pas de guides d'entraînement, de zones cardiaques ou de VO2 max.

## D'où viennent les preuves

- **Google** : suggestions de recherche relevées le 27 décembre, en anglais, français et allemand. Elles prouvent que des gens tapent la phrase, pas combien.
- **App Store** : popularité Astro du 27 décembre (de 5, presque personne, à 100).
- **Search Console** (export du 6 décembre) : FitnessStats n'a presque rien, 1 affichage par guide, et la page d'accueil n'était pas encore indexée. On part de zéro : une page publiée aujourd'hui peut mettre des semaines à apparaître.

## Les pages, dans l'ordre

| | Page | Recherche visée | Preuve | Langues | Pourquoi FitnessStats répond | Quand |
|---|---|---|---|---|---|---|
| 1 | Year in Sport de Strava sans abonnement | « strava year in sport free alternative », « how to see strava year in sport without subscription », « strava jahresrückblick kostenlos » | La plus forte : une dizaine de suggestions en anglais, trois en allemand. Le bilan est réservé aux abonnés depuis décembre 2025, encore en décembre 2026 (road.cc, Slashdot, Inertial) | en, de, puis fr (demande plus faible) | Le Récap de l'année est gratuit. Limite à dire : il lit Apple Santé, donc seulement les activités Strava qui y sont enregistrées | **Avant la 3.0**, tout de suite : l'intérêt retombe après janvier |
| 2 | Voir tout son historique et ses totaux Apple Watch | « how to see total miles run on apple watch », « how to see yearly miles on apple watch », « apple watch workout history », « apple watch gesamtkilometer anzeigen », « historique exercice apple watch » | Présente toute l'année, dans les trois langues ; la question revient sur le forum d'Apple | en, de, fr | On montre d'abord ce qu'Apple permet, puis l'app : totaux par mois et par année. Limite à dire : au-delà des mois gratuits, l'historique complet est payant | À la sortie de la 3.0 |
| 3 | Partager une séance Apple Watch en story Instagram | « how to add apple watch workout to instagram story » | Bonne en anglais, rien en français ni en allemand. Fitness Wrapped a publié le même guide le 24 décembre | en d'abord | Images prêtes, sticker transparent, tracé animé. Gratuit, avec le filigrane | À la sortie de la 3.0 |
| 4 | Le guide « Apple Watch Wrapped » déjà en ligne, refait | « apple fitness wrapped », « how to get apple fitness wrapped », « fitness wrapped 2026 » | Très forte en anglais, et la même en France et en Allemagne. App Store US : popularité 35, on est 17e à 27e selon le relevé | en, fr, de (existent) | C'est exactement le Récap | Nouvelles captures à la sortie de la 3.0 ; garder l'adresse |
| 5 | Alternative à Relive | « relive alternative free », « relive alternative kostenlos » | Bonne dans les trois langues, mais une partie des recherches parle de cartes graphiques AMD | en, à décider après les trois premières | Tracé animé et relief 3D en vidéo. Limite à dire : pas de photos posées le long du parcours, pas d'Android | Plus tard |

La page d'accueil vise le nom de l'app et « apple watch stats app ». Elle ne cherche pas à gagner « fitness stats » seul : ce nom appartient de fait à l'app d'Indie Computing Labs.

## Écartées

- **Exporter en GPX** : beaucoup de recherches, mais ce n'est pas ce que l'app apporte.
- **« Pourquoi l'app Forme est si mauvaise »** : recherchée, mais les gens veulent dépanner ou comparer Apple Fitness+.
- **« Route 3D », « partager mon tracé »** : aucune suggestion, personne ne le cherche avec ces mots.
- **« Fitness Wrapped » comme nom** : c'est le nom d'un concurrent, premier sur l'App Store pour ce mot (52 avis) et auteur de 13 guides sur les mêmes sujets. On garde « Apple Watch Wrapped » et « year in review ».

## Comment on saura si ça marche

Un code de campagne App Store par page (`ct=guide-strava`, `guide-history`, `guide-instagram`, `guide-wrapped`). Trois mois après la publication de chacune, on regarde les premiers téléchargements, pas les affichages. Si les trois premières n'amènent presque rien, on arrête d'écrire et on met le temps ailleurs.

## Ce qui peut partir avant la 3.0

- La page 1, écrite avec ce que montre la version actuelle (2.8.4).
- La version et la note de l'App Store dans `_data/fitnessstats.yml` (2.8.4, 4,7 sur 18 avis).
- La politique de confidentialité, à publier juste avant l'envoi de la 3.0 à Apple.

Tout le reste (page d'accueil, captures, traductions, guides 2 à 4) attend le jour de la sortie.

## Sources

- https://road.cc/content/news/strava-year-sport-now-only-subscribers-317425
- https://inertial.run/blog/strava-year-in-sport-not-showing/ (16 décembre 2026 ; renvoie à l'aide de Strava, à relire avant d'écrire la page 1)
- https://the5krunner.com/2026/12/05/fitness-wrapped-apple-health-year-in-review/ (Apple n'a pas de bilan annuel)
- https://fitnesswrapped.com/guides
- Forum d'Apple : fils 8031872, 252226453, 253524790 (vus dans les résultats de recherche, plus lisibles directement aujourd'hui)
