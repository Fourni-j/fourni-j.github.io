# FitnessStats : plan SEO (27 décembre 2026)

Le sujet, pour l'instant : **le récap de l'année**, avec l'Apple Watch, avec Strava, avec Garmin. Ensuite les statistiques et les widgets.

## Les pages, dans l'ordre

| | Page | Ce que les gens cherchent | Demande | Où on en est |
|---|---|---|---|---|
| 1 | Avoir le récap de l'année avec l'Apple Watch | « apple fitness wrapped », « apple watch year in review », « fitness wrapped 2026 » (popularité 35 sur l'App Store américain) | Forte en anglais, et la même en France et en Allemagne | Refait en en, fr, de. Mêmes adresses |
| 2 | Bilan annuel Strava sans abonnement | « how to see strava year in sport without subscription », « strava jahresrückblick kostenlos », « bilan strava 2026 » | Forte en anglais et en allemand, plus faible en français | Écrit en en, fr, de |
| 3 | Bilan annuel Garmin sans Connect+ | « garmin year in review free », « garmin wrapped 2026 », « garmin bilan annuel », « garmin jahresrückblick anzeigen » | Forte dans les trois langues | Écrit en en, fr, de |
| 4 | Voir ses stats : totaux par mois et par année | « how to see total miles run on apple watch », « how to see yearly miles on apple watch », « apple watch gesamtkilometer anzeigen » | Bonne en anglais et en allemand. En français, presque rien pour « voir ses statistiques » ; plutôt « historique exercice apple watch » | À écrire |
| 5 | Widgets pour ses séances | « workout widget iphone », « running widget iphone », « apple fitness widget lock screen », « strava widget iphone weekly mileage » | Moyenne en anglais. **Presque rien en français et en allemand** | À écrire, en anglais seulement |
| 6 | Quelles apps enregistrent dans Apple Santé | « peloton apple health », « coros apple health sync », « polar apple health »… | Chaque marque est recherchée, mais pour dépanner une synchro, pas pour trouver une app de stats | Une seule page d'ensemble, pas une par marque |

Plus tard : partager une séance en story Instagram, alternative à Relive.

## Ce que chaque page doit dire honnêtement

FitnessStats lit Apple Santé, et rien d'autre. Ne jamais écrire « connecter Strava » ou « connecter Garmin ».

| Service | Écrit dans Apple Santé ? | Limites |
|---|---|---|
| Strava | Oui, avec « Send to Health » : tracé, type, distance, temps, calories | Pas le tracé des activités venues d'une autre marque (Garmin, Zwift). L'aide ne dit rien des activités passées, du cœur ni du dénivelé |
| Garmin Connect | Oui | **Deux semaines de passé au plus**, jamais le tracé GPS, seulement les valeurs haute et basse du cœur, et l'app doit être ouverte |
| Peloton | Oui, avec l'autorisation d'écriture | Les séances du vélo ou du tapis n'arrivent qu'après avoir ouvert l'app sur l'iPhone |
| Polar Flow | Oui : type, durée, distance, énergie, cœur moyen | « Sync now » renvoie les deux dernières semaines |
| COROS | Oui, les nouvelles séances | Rien trouvé sur le tracé |
| Wahoo | Oui | Détail des données à vérifier |
| Google Health (Fitbit), Oura | Oui, tracé compris | |
| Zwift | Pas de page officielle trouvée ; sur leur forum, l'équipe dit ne pas prendre en charge Apple Santé directement | Ne rien affirmer |
| Suunto | Aucune page officielle trouvée | Ne rien affirmer |

**Conséquence pour Garmin** : quelqu'un qui active le partage aujourd'hui n'aura pas son année 2026. La page le dit, et l'envoie vers les rapports de Garmin.

**Doublons** (vérifié dans le code, 2.8.4 et 3.0) : si la montre et Strava enregistrent la même séance dans Santé, FitnessStats compte les deux. Le tableau de bord filtre par app, le Récap compte tout. Les pages l'expliquent.

## Ce qui peut partir avant la 3.0

**Les pages 1, 2 et 3, dans les trois langues.** Elles décrivent seulement ce que fait la 2.8.4, avec ses captures. C'est urgent : la demande retombe après janvier, et le récap 2026 n'est gratuit que jusqu'au 31 janvier.

Au moment de les publier seules, les liens vers les pages d'accueil française et allemande doivent pointer vers la page anglaise, puisqu'elles attendent la 3.0.

Tout le reste attend :

- **Juste avant l'envoi à Apple** : la politique de confidentialité.
- **Le jour de la sortie** : les pages d'accueil en, fr, de, la carte FitnessStats en haut du site, les captures 3.0 dans les guides, l'article « FitnessStats 3.0 », et le lien « What's new » de l'en-tête qui y mène (`nav` dans `_data/fitnessstats_i18n.yml`). Mettre aussi à jour `_data/fitnessstats.yml` et `llms.txt`.

L'article 3.0 : un problème par nouveauté, dans l'ordre de la page d'accueil (récap, séance en relief et relecture, partage, historique), avec les vidéos déjà faites.

## Comment on saura si ça marche

Les guides de FridgeBuddy font 88 % des affichages du site dans Google, mais n'ont pas augmenté les installations de façon mesurable (2,3 % des premiers téléchargements viennent du web, contre 2,4 % avant). D'où peu de pages, chacune sur une recherche où l'app est la réponse.

Un code de campagne par page : `guide-recap`, `guide-strava`, `guide-garmin`, suivi de l'emplacement (`-banner`, `-header`, `-bottom`). Fin mars, on regarde les premiers téléchargements, pas les affichages. Si les trois premières n'amènent presque rien, on arrête d'écrire.

FitnessStats part de zéro dans Google : une page publiée aujourd'hui peut mettre des semaines à apparaître. L'effet de cette année sera sans doute petit ; les adresses resteront pour décembre 2027.

## Preuves

Google : suggestions de recherche du 27 décembre, en anglais, français et allemand. Elles prouvent que des gens tapent la phrase, pas combien. App Store : popularité Astro du 27 décembre.

Aides officielles :

- Strava, lue directement : https://support.strava.com/hc/en-us/articles/216917527-Health-App-and-Strava, https://support.strava.com/en-us/articles/15401959-how-do-i-view-my-year-in-sport, https://support.strava.com/en-us/articles/15401618, https://support.strava.com/en-us/articles/15401741
- Garmin, **lue seulement à travers les extraits d'un moteur de recherche** (le site refuse la lecture automatique) ; à ouvrir une fois à la main avant de publier la page 3 : https://support.garmin.com/en-US/?faq=lK5FPB9iPF5PXFkIpFlFPA, https://support.garmin.com/en-US/?faq=99CGXYuO9u7lywZQWn7B46, https://support.garmin.com/en-US/?faq=awrd4J1Du94fqM3SxQ0biA
- Pour la page 6, lues de la même façon : https://support.onepeloton.com/s/article/360022843811-Apple-Health?language=en_US, https://support.polar.com/us-en/support/connecting_polar_flow_with_apple_health, https://support.coros.com/hc/en-us/articles/360041549551-Connecting-Apple-Health-with-COROS-App, https://support.wahoofitness.com/hc/en-us/articles/204280874-Share-an-activity-to-a-third-party-app-Wahoo-app
- Google Health et Oura, lues directement : https://support.google.com/googlehealth/answer/17037331, https://support.ouraring.com/hc/en-us/articles/360025438734

## Écartées

- **Exporter en GPX** : beaucoup de recherches, mais ce n'est pas ce que l'app apporte.
- **« Fitness Wrapped » comme nom** : c'est celui d'un concurrent, premier sur l'App Store pour ce mot. On garde « Apple Watch Wrapped » et « year in review ».
- **Récap annuel Polar ou Suunto** : aucune vraie demande.
