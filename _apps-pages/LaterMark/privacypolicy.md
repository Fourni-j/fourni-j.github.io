---
layout: modern-app-page
title: Privacy Policy
ios_app_id: 6757079584
include_in_header: false
---

**Last updated:** November 29, 2026

This privacy policy describes how the LaterMark app ("LaterMark", "the app"), including its Share extension, handles your information. LaterMark is developed by Charles-Adrien Fournier, an independent developer based in Paris, France, who is responsible for the data processing described here. You can reach me at [feedback@cafournier.com](mailto:feedback@cafournier.com).

The short version: your links belong to you. Your library is stored on your device and in your private iCloud space, where I cannot see it. LaterMark has no user accounts, shows no ads, contains no analytics or advertising SDK, does not sell personal data and does not track you across apps or websites. To work, it relies on a few services, each listed below with the data it receives.

<br>

## Your library and iCloud sync

What you add to LaterMark is stored:

- **On your device**, in a space shared by the app and its Share extension, so you can save links from other apps.
- **In your private iCloud database (Apple CloudKit)**, so your library syncs across your Apple devices. This data is tied to your Apple Account and is not accessible to me.

This covers the links you save (address, title, preview image address, word count, reading and archive status, date added and date last opened), your tags, your collections (including which ones are private), your highlights (the highlighted text, its color and its position in the page), and the feeds you follow with their articles.

<br>

## Data that stays on your device

- **Offline copies** of the pages you save for offline reading, cached images, your recent searches and your settings. Offline copies are excluded from device backups.
- **Private collections** are unlocked with Face ID, Touch ID or your passcode through Apple's LocalAuthentication framework. The app only learns whether authentication succeeded; it never receives biometric data.
- **Apple Intelligence features** (article summaries and tag or collection suggestions) run on your device with Apple's on-device model. The text is not sent to me or to any other service.
- **Import and export**: the files you import (browser bookmarks, Instapaper exports, LaterMark backups) are read on your device. The backups you export are created on your device and go only where you choose to send them.

<br>

## Websites you save, read and follow

To show and keep your links, LaterMark connects directly to the websites concerned:

- When you save a link, the app downloads the page to read its title, image and length. To suggest tags and collections, it also reads an excerpt of the page.
- When you save a page for offline reading, the app loads it in the background and stores a copy on your device.
- Preview images are downloaded from the sites that host them.
- Feeds are fetched from their publishers, including during background refresh.
- The in-app browser loads pages the way Safari does. Websites may set cookies and use their own analytics or ads, under their own privacy policies.

Like any visit, these requests send your IP address, the address requested and a browser-like user agent to the website. LaterMark does not add any tracker to the pages you read.

<br>

## YouTube, Reddit and X links

To get the title and thumbnail of a saved YouTube video, Reddit post or X (Twitter) post, the app sends the link's address to that platform's oEmbed service:

- [YouTube](https://www.youtube.com/oembed) (Google), for YouTube links;
- [Reddit](https://www.reddit.com), for Reddit links. Reddit share links are first opened to find the post they point to;
- [X](https://publish.twitter.com/oembed), for X and Twitter links.

These services receive the link's address and your IP address, and nothing else from LaterMark.

<br>

## Feed icons

When a feed does not provide its own image, its icon is loaded from Google's favicon service, which receives the domain name of the feed's website (for example, example.com) and your IP address.

<br>

## Purchases

LaterMark is free to download and offers an optional Pro subscription and a lifetime purchase, paid through Apple's App Store. Payment details never reach me: Apple processes all transactions.

To know which purchases you are entitled to, the app uses RevenueCat. RevenueCat receives your purchase history (products, dates, renewals, cancellations and refunds), a random identifier created on first launch, the identifier iOS assigns to my apps on your device (identifier for vendor), and technical details such as the app version, iOS version and App Store country. If you installed LaterMark from an Apple Ads ad, RevenueCat also receives from Apple the campaign that led to the install, so I can tell which campaigns work. This uses no advertising identifier and does not require tracking permission. RevenueCat is not used by the Share extension.

<br>

## Feature requests and chat

The Feature Requests screen, in your profile, opens a board run by WishKit. The requests, comments and votes you post are sent to WishKit with a random identifier the app creates for this board. New requests are reviewed before other users can see them; comments are visible to other LaterMark users. The board also includes a chat to write to me directly; those messages are visible only to me. WishKit also receives the app's name, its bundle identifier and the version of the WishKit SDK.

If you have a monthly or yearly subscription, the app tells WishKit its monthly value, under the same random identifier, so I can see which requests matter to subscribers. This is sent when the app refreshes your subscription status, even if you never open the board. Nothing is sent for a lifetime purchase.

The board does not ask for your name or email address. Please do not include personal information in what you post. The "See translation" button translates posts on your device with Apple's Translation framework.

<br>

## Support emails

"Contact Us" in your profile, and "Request a Source" in Data, open your email app: the message is sent from your own address. The app prefills your app and iOS versions to help me look into your request; you can edit or remove them before sending.

<br>

## Other Apple features

- **Handoff**: the page you are reading in the in-app browser can be continued on your other Apple devices through Apple's Handoff.
- **Ratings**: the rating prompt is shown by Apple. The app only counts, on your device, how many links you have saved to decide when to ask.

<br>

## My website

The guides added to your library on first launch, the Terms of Use and this policy are pages of cafournier.com, hosted by GitHub Pages. Opening them sends your IP address to GitHub, and the pages load fonts from Google Fonts and jsDelivr.

<br>

## Who receives data

- **Apple** (iCloud, App Store, Apple Ads attribution, Handoff), under [Apple's privacy policy](https://www.apple.com/legal/privacy/).
- **RevenueCat, Inc.** (United States): purchase history, random identifier, identifier for vendor, technical details and Apple Ads campaign, stored in the United States. These transfers rely on the European Commission's Standard Contractual Clauses. [RevenueCat's privacy policy](https://www.revenuecat.com/privacy).
- **WishKit LLC** (United States): feature requests, comments, votes, chat messages, the board's random identifier and the monthly value of a subscription, hosted in the United States. [WishKit's privacy policy](https://www.wishkit.io/privacy-policy).
- **Google** (YouTube oEmbed, favicon service, Google Fonts): addresses of saved YouTube links and domain names of followed feeds. [Google's privacy policy](https://policies.google.com/privacy).
- **Reddit, Inc.**: addresses of saved Reddit links. [Reddit's privacy policy](https://www.reddit.com/policies/privacy-policy).
- **X Corp.**: addresses of saved X and Twitter links. [X's privacy policy](https://x.com/en/privacy).
- **GitHub** (hosting of cafournier.com) and **jsDelivr** (fonts on cafournier.com). [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **The websites you save, read and follow**, under their own privacy policies.

<br>

## Legal bases and retention

Under the EU General Data Protection Regulation (GDPR):

- **Features you use** (sync, link previews, offline reading, feeds, purchases, the feature request board) rely on providing the service you ask for (Article 6(1)(b)).
- **Apple Ads attribution and the subscription value shared with WishKit** rely on my legitimate interest in knowing which campaigns work and which requests matter to subscribers (Article 6(1)(f)). You can object at any time.
- **Feature requests, chat messages and support emails** rely on my legitimate interest in answering what you choose to send me (Article 6(1)(f)).

Your library stays in your iCloud and on your device until you delete it. Purchase records are kept as long as needed to provide your purchases and meet accounting obligations. Feature requests, comments and chat messages stay on WishKit until you or I remove them. Support emails are kept as long as needed to handle your request and its follow-ups. Google, Reddit, X and the websites you visit keep their own logs under their own policies.

<br>

## Deleting your data

- Deleting a link, tag, collection, highlight or feed in the app removes it from your device and from your private iCloud database.
- To delete everything: delete the app, which removes the data stored on your device, including offline copies. Then delete LaterMark's iCloud data in Settings > [your name] > iCloud > Manage Storage (called Manage Account Storage on some iOS versions) > LaterMark > Delete Data from iCloud. This removes your library from all your devices.
- To stop syncing without deleting, turn off iCloud for LaterMark in Settings > [your name] > iCloud.
- To remove a feature request, comment or chat message, or your purchase records at RevenueCat, write to [feedback@cafournier.com](mailto:feedback@cafournier.com). LaterMark has no accounts, so tell me what to look for: the text of the request or comment, or the date and product of the purchase.

<br>

## Your rights

You can ask to access, correct or delete your data, to restrict or object to its processing, and to receive it in a portable format. Write to [feedback@cafournier.com](mailto:feedback@cafournier.com); I reply within one month. The data in your iCloud stays under your control and can be deleted from the app or from iOS Settings.

You can also lodge a complaint with the French data protection authority, the [CNIL](https://www.cnil.fr), or with the authority of your country.

<br>

## What LaterMark does not do

- No user account is required, and none is created.
- No advertising, no advertising identifier, no analytics SDK, no cross-app tracking.
- No sale or rental of personal data to anyone.

<br>

## Children

LaterMark is not directed at children and does not knowingly collect personal information from children.

<br>

## Changes to this policy

If the app's data practices change, this page will be updated and the "Last updated" date revised. Significant changes will be highlighted in the app's release notes.

<br>

## Contact

For any privacy question or request, contact [feedback@cafournier.com](mailto:feedback@cafournier.com).

<br>

---

<br>

# Politique de confidentialité (version française)

**Dernière mise à jour :** 29 novembre 2026

Cette politique décrit comment l'app LaterMark (« LaterMark », « l'app »), y compris son extension de partage, traite vos informations. LaterMark est développée par Charles-Adrien Fournier, développeur indépendant installé à Paris, qui est responsable des traitements décrits ici. Vous pouvez m'écrire à [feedback@cafournier.com](mailto:feedback@cafournier.com).

En bref : vos liens vous appartiennent. Votre bibliothèque est stockée sur votre appareil et dans votre espace iCloud privé, auquel je n'ai pas accès. LaterMark n'a pas de compte utilisateur, n'affiche pas de publicité, ne contient aucun SDK d'analyse ou de publicité, ne vend aucune donnée personnelle et ne vous piste pas d'une app ou d'un site à l'autre. Pour fonctionner, elle s'appuie sur quelques services, listés ci-dessous avec les données que chacun reçoit.

<br>

## Votre bibliothèque et la synchronisation iCloud

Ce que vous ajoutez à LaterMark est stocké :

- **Sur votre appareil**, dans un espace partagé par l'app et son extension de partage, pour que vous puissiez enregistrer des liens depuis d'autres apps.
- **Dans votre base iCloud privée (Apple CloudKit)**, pour synchroniser votre bibliothèque entre vos appareils Apple. Ces données sont liées à votre compte Apple et ne me sont pas accessibles.

Cela comprend les liens enregistrés (adresse, titre, adresse de l'image d'aperçu, nombre de mots, statut de lecture et d'archivage, date d'ajout et de dernière ouverture), vos tags, vos collections (y compris celles qui sont privées), vos surlignages (texte surligné, couleur et position dans la page) et les flux que vous suivez avec leurs articles.

<br>

## Les données qui restent sur votre appareil

- **Les copies hors ligne** des pages enregistrées pour la lecture hors ligne, les images en cache, vos recherches récentes et vos réglages. Les copies hors ligne sont exclues des sauvegardes de l'appareil.
- **Les collections privées** se déverrouillent avec Face ID, Touch ID ou votre code, via le framework LocalAuthentication d'Apple. L'app sait seulement si l'authentification a réussi ; elle ne reçoit jamais de donnée biométrique.
- **Les fonctions Apple Intelligence** (résumés d'articles, suggestions de tags et de collections) tournent sur votre appareil avec le modèle local d'Apple. Le texte n'est envoyé ni à moi ni à aucun autre service.
- **Import et export** : les fichiers importés (favoris de navigateur, exports Instapaper, sauvegardes LaterMark) sont lus sur votre appareil. Les sauvegardes exportées sont créées sur votre appareil et ne vont que là où vous les envoyez.

<br>

## Les sites que vous enregistrez, lisez et suivez

Pour afficher et conserver vos liens, LaterMark se connecte directement aux sites concernés :

- Quand vous enregistrez un lien, l'app télécharge la page pour en lire le titre, l'image et la longueur. Pour suggérer des tags et des collections, elle en lit aussi un extrait.
- Quand vous enregistrez une page pour la lecture hors ligne, l'app la charge en arrière-plan et en garde une copie sur votre appareil.
- Les images d'aperçu sont téléchargées depuis les sites qui les hébergent.
- Les flux sont récupérés chez leurs éditeurs, y compris pendant l'actualisation en arrière-plan.
- Le navigateur intégré charge les pages comme Safari. Les sites peuvent déposer des cookies et utiliser leurs propres outils d'analyse ou de publicité, selon leurs propres politiques.

Comme toute visite, ces requêtes transmettent au site votre adresse IP, l'adresse demandée et un identifiant de navigateur (user agent). LaterMark n'ajoute aucun traceur aux pages que vous lisez.

<br>

## Liens YouTube, Reddit et X

Pour obtenir le titre et la miniature d'une vidéo YouTube, d'un post Reddit ou d'un post X (Twitter) enregistré, l'app envoie l'adresse du lien au service oEmbed de la plateforme :

- [YouTube](https://www.youtube.com/oembed) (Google), pour les liens YouTube ;
- [Reddit](https://www.reddit.com), pour les liens Reddit. Les liens de partage Reddit sont d'abord ouverts pour trouver le post vers lequel ils pointent ;
- [X](https://publish.twitter.com/oembed), pour les liens X et Twitter.

Ces services reçoivent l'adresse du lien et votre adresse IP, et rien d'autre de la part de LaterMark.

<br>

## Icônes des flux

Quand un flux ne fournit pas sa propre image, son icône est chargée depuis le service d'icônes de Google, qui reçoit le nom de domaine du site du flux (par exemple exemple.fr) et votre adresse IP.

<br>

## Achats

LaterMark est gratuite et propose un abonnement Pro optionnel ainsi qu'un achat à vie, payés via l'App Store d'Apple. Vos données de paiement ne me parviennent jamais : Apple traite toutes les transactions.

Pour savoir à quels achats vous avez droit, l'app utilise RevenueCat. RevenueCat reçoit votre historique d'achats (produits, dates, renouvellements, résiliations et remboursements), un identifiant aléatoire créé au premier lancement, l'identifiant qu'iOS attribue à mes apps sur votre appareil (identifiant pour le fournisseur, IDFV) et des informations techniques comme la version de l'app, la version d'iOS et le pays de l'App Store. Si vous avez installé LaterMark depuis une publicité Apple Ads, RevenueCat reçoit aussi d'Apple la campagne à l'origine de l'installation, pour que je sache quelles campagnes fonctionnent. Cela n'utilise aucun identifiant publicitaire et ne demande pas d'autorisation de suivi. L'extension de partage n'utilise pas RevenueCat.

<br>

## Demandes de fonctionnalités et chat

L'écran « Demandes de fonctionnalités », dans votre profil, ouvre un tableau géré par WishKit. Les demandes, commentaires et votes que vous publiez sont envoyés à WishKit avec un identifiant aléatoire que l'app crée pour ce tableau. Les nouvelles demandes sont relues avant d'être visibles par les autres utilisateurs ; les commentaires sont visibles par les autres utilisateurs de LaterMark. Le tableau propose aussi un chat pour m'écrire directement ; ces messages ne sont visibles que par moi. WishKit reçoit aussi le nom de l'app, son identifiant de bundle et la version du SDK WishKit.

Si vous avez un abonnement mensuel ou annuel, l'app transmet à WishKit sa valeur mensuelle, sous le même identifiant aléatoire, pour que je voie quelles demandes comptent pour les abonnés. L'envoi a lieu quand l'app actualise votre statut d'abonnement, même si vous n'ouvrez jamais le tableau. Rien n'est envoyé pour un achat à vie.

Le tableau ne demande ni votre nom ni votre adresse e-mail. Merci de ne pas inclure d'informations personnelles dans vos publications. Le bouton de traduction traduit les publications sur votre appareil, avec le framework Translation d'Apple.

<br>

## E-mails au support

« Nous contacter » dans votre profil, et « Demander une source » dans Données, ouvrent votre app de messagerie : le message part de votre propre adresse. L'app préremplit vos versions de l'app et d'iOS pour m'aider à traiter votre demande ; vous pouvez les modifier ou les supprimer avant l'envoi.

<br>

## Autres fonctions Apple

- **Handoff** : la page ouverte dans le navigateur intégré peut être reprise sur vos autres appareils Apple grâce à Handoff.
- **Notes** : la demande de note est affichée par Apple. L'app compte seulement, sur votre appareil, le nombre de liens enregistrés pour choisir quand la proposer.

<br>

## Mon site web

Les guides ajoutés à votre bibliothèque au premier lancement, les conditions d'utilisation et cette politique sont des pages de cafournier.com, hébergé par GitHub Pages. Les ouvrir transmet votre adresse IP à GitHub, et ces pages chargent des polices depuis Google Fonts et jsDelivr.

<br>

## Qui reçoit des données

- **Apple** (iCloud, App Store, attribution Apple Ads, Handoff), selon la [politique de confidentialité d'Apple](https://www.apple.com/fr/legal/privacy/).
- **RevenueCat, Inc.** (États-Unis) : historique d'achats, identifiant aléatoire, identifiant pour le fournisseur, informations techniques et campagne Apple Ads, stockés aux États-Unis. Ces transferts reposent sur les clauses contractuelles types de la Commission européenne. [Politique de RevenueCat](https://www.revenuecat.com/privacy).
- **WishKit LLC** (États-Unis) : demandes, commentaires, votes, messages du chat, identifiant aléatoire du tableau et valeur mensuelle d'un abonnement, hébergés aux États-Unis. [Politique de WishKit](https://www.wishkit.io/privacy-policy).
- **Google** (oEmbed YouTube, service d'icônes, Google Fonts) : adresses des liens YouTube enregistrés et noms de domaine des flux suivis. [Politique de Google](https://policies.google.com/privacy?hl=fr).
- **Reddit, Inc.** : adresses des liens Reddit enregistrés. [Politique de Reddit](https://www.reddit.com/policies/privacy-policy).
- **X Corp.** : adresses des liens X et Twitter enregistrés. [Politique de X](https://x.com/fr/privacy).
- **GitHub** (hébergement de cafournier.com) et **jsDelivr** (polices de cafournier.com). [Déclaration de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **Les sites que vous enregistrez, lisez et suivez**, selon leurs propres politiques.

<br>

## Bases légales et durées de conservation

Au sens du Règlement général sur la protection des données (RGPD) :

- **Les fonctions que vous utilisez** (synchronisation, aperçus des liens, lecture hors ligne, flux, achats, tableau des demandes) reposent sur la fourniture du service que vous demandez (article 6(1)(b)).
- **L'attribution Apple Ads et la valeur d'abonnement transmise à WishKit** reposent sur mon intérêt légitime à savoir quelles campagnes fonctionnent et quelles demandes comptent pour les abonnés (article 6(1)(f)). Vous pouvez vous y opposer à tout moment.
- **Les demandes de fonctionnalités, messages du chat et e-mails au support** reposent sur mon intérêt légitime à répondre à ce que vous choisissez de m'envoyer (article 6(1)(f)).

Votre bibliothèque reste dans votre iCloud et sur votre appareil jusqu'à ce que vous la supprimiez. Les données d'achat sont conservées le temps nécessaire pour fournir vos achats et respecter les obligations comptables. Les demandes, commentaires et messages du chat restent chez WishKit jusqu'à ce que vous ou moi les supprimions. Les e-mails au support sont conservés le temps de traiter votre demande et son suivi. Google, Reddit, X et les sites que vous visitez conservent leurs propres journaux selon leurs propres politiques.

<br>

## Supprimer vos données

- Supprimer un lien, un tag, une collection, un surlignage ou un flux dans l'app le retire de votre appareil et de votre base iCloud privée.
- Pour tout supprimer : supprimez l'app, ce qui efface les données stockées sur votre appareil, copies hors ligne comprises. Supprimez ensuite les données iCloud de LaterMark dans Réglages > [votre nom] > iCloud > Gérer le stockage (ou Gérer le stockage du compte selon la version d'iOS) > LaterMark > Supprimer les données d'iCloud. Votre bibliothèque disparaît alors de tous vos appareils.
- Pour arrêter la synchronisation sans rien supprimer, désactivez iCloud pour LaterMark dans Réglages > [votre nom] > iCloud.
- Pour supprimer une demande, un commentaire ou un message du chat, ou vos données d'achat chez RevenueCat, écrivez à [feedback@cafournier.com](mailto:feedback@cafournier.com). LaterMark n'a pas de compte : indiquez-moi ce qu'il faut chercher, par exemple le texte de la demande ou du commentaire, ou la date et le produit de l'achat.

<br>

## Vos droits

Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression, la limitation de leur traitement ou vous y opposer, et les recevoir dans un format portable. Écrivez à [feedback@cafournier.com](mailto:feedback@cafournier.com) ; je réponds sous un mois. Les données de votre iCloud restent sous votre contrôle et peuvent être supprimées depuis l'app ou depuis les Réglages d'iOS.

Vous pouvez aussi adresser une réclamation à la [CNIL](https://www.cnil.fr) ou à l'autorité de protection des données de votre pays.

<br>

## Ce que LaterMark ne fait pas

- Aucun compte n'est demandé, et aucun n'est créé.
- Pas de publicité, pas d'identifiant publicitaire, pas de SDK d'analyse, pas de pistage entre apps.
- Aucune vente ni location de données personnelles.

<br>

## Enfants

LaterMark ne s'adresse pas aux enfants et ne collecte pas sciemment d'informations personnelles concernant des enfants.

<br>

## Modifications de cette politique

Si les pratiques de l'app changent, cette page sera mise à jour et sa date de mise à jour modifiée. Les changements importants seront signalés dans les notes de version de l'app.

<br>

## Contact

Pour toute question ou demande liée à vos données, écrivez à [feedback@cafournier.com](mailto:feedback@cafournier.com).
