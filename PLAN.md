# Maxlware XVZ — Fiche de route

| Champ | Valeur |
| --- | --- |
| Projet | Maxlware XVZ |
| Version | 1.0.0 |
| Build | AB4 |
| Canal | production (test et beta disponibles) |
| Stack | React + Vite + JavaScript, React Router |
| Police | Syne (auto-hébergée), icônes Papicons |
| Footer | texte Syne avec trois vrais liens et bannière Maxlware (noire en clair, blanche en sombre) |
| Statut | Livré — build AB4, médias à fournir |
| Pages | `/`, `/projects`, `/news`, `/news/:slug`, `/freelance`, `/status`, `/stats`, `/playground`, `/jobs`, `/legal`, `/legal/:slug` |
| Date du plan | 12/12/2026 |

---

## Révisions — build AA2 (13/12/2026)

- **Thème** : mode sombre `#121212`, bascule dans le header et le menu mobile, choix mémorisé, défaut = réglage du système. Le mode clair reste la référence.
- **Héro** : vidéo sur toute la largeur. Bandeau de projets vertical superposé à droite, sans fond, texte blanc. Le dégradé bleu sert de fond tant que la vidéo n'est pas lue.
- **Sections** : numéros retirés.
- **Expériences** : format de la capture — logo carré, intitulé, entreprise et lieu, dates, description. Logos dc2scale et Papillon recadrés depuis la capture.
- **Compétences** : même format que les expériences, en plus petit.
- **Navigation** : transition de page (fondu + montée de 14 px).
- **Sélection** : bleu translucide, jamais opaque.
- **Images** : fondu à l’affichage, fonds de remplacement neutres.
- **Build** : AA2.

---

## Révisions — build AA3 (13/12/2026)

- **Hej!** : soulignement complet au survol ou au focus, avec une note « Hej = Bonjour en suédois » et un lien vers IKEA qui s’ouvre dans un nouvel onglet.
- **Logo du header** : copie `https://maxlware.com` au clic, sans changer de page.
- **Icônes** : Accueil, Projets et Légal ont une icône Papicons dans le header et le menu mobile.
- **Notifications** : un toast en bas à droite confirme la copie du lien du site et du pseudo Discord.
- **Licences** : Vince Linise ajouté en MIT dans le tableau des librairies et ressources.
- **Build** : AA3.

---

## Révisions — build AA4 (13/12/2026)

- **Logo** : seul le symbole copie le lien ; « Maxlware » renvoie à l’accueil. Le symbole est plus grand et grossit au survol.
- **Note « Hej »** : centrée au-dessus du titre, avec une icône info, une carte blanche en clair et noire en sombre, plus étroite et plus haute.
- **Images** : correction des images en cache qui restaient invisibles après un changement de page.
- **Expérience pro** : OVHcloud (Croix, février 2025) remplace dc2scale et Papillon.
- **ÉcoleDirecte Plus** : rôle « Application scolaire ».
- **Build** : AA4.

---

## Révisions — build AA5 (13/12/2026)

- **Note « Hej »** : le lien « En savoir plus » est à côté du texte sur ordinateur ; la carte reste empilée sur mobile.
- **Release** : `scripts/release.py` (ou `npm run release`) demande la version, incrémente le build, build le site et crée un zip dans `releases/`.
- **Licences** : `@vitejs/plugin-react` ajouté au tableau des librairies.
- **Build** : AA5.

---

## Révisions — build AA7 (15/12/2026)

- **Accueil mobile** : le carrousel de projets passe sous « Hej! » et sous les logos partenaires, en défilement horizontal.
- **Freelance** : nouvelle page `/freelance` — projets, méthode de conception, livraisons, prix sur devis, points importants et questionnaire qui prépare un message à copier ou à ouvrir par mail.
- **Statuts** : nouvelle page `/status` — carte OpenStreetMap interactive (Leaflet) en pleine largeur avec Gravelines (GRV) et Paris (CDG), serveurs avec leurs Eggs dépliables, service maxlware.com et légende des cinq états. Données de synthèse, sans historique.
- **Navigation** : Freelance et Statuts ajoutés entre Projets et Légal.
- **Confidentialité** : le questionnaire Freelance reste dans le navigateur, rien n’est envoyé.
- **Build** : AA7.

---

## Révisions — build AA8 (15/12/2026)

- **Statistiques** : nouvelle page `/stats` — chiffres clés et graphiques en bâton (visites par mois, pages les plus visitées, clics par élément, visites par appareil). Les données sont fictives et indicatives, en attendant le backend. Export en CSV ou en JSON.
- **Playground** : nouvelle page `/playground` — présente les petits projets à venir et indique « Pas encore disponible », avec un lien vers Projets.
- **Navigation** : Statistiques et Playground ajoutés entre Statuts et Légal. Le header garde la largeur de 5 liens au maximum ; des flèches gauche et droite permettent de voir les autres liens sur ordinateur et tablette, et le lien actif est recentré.
- **Build** : AA8.

---

## Révisions — build AA9 (22/12/2026)

- **Statuts** : Strasbourg (STG) remplace Gravelines comme serveur principal ; Paris (CDG) reste le serveur secondaire. Page refaite dans l’esprit d’une page de statut classique : bandeau global, services, serveurs avec leurs Eggs visibles, incidents, carte des emplacements et légende. Données de démonstration.
- **Freelance** : questionnaire étape par étape, une question à la fois avec des choix façon QCM. Le message de la demande n’apparaît qu’à la fin.
- **Jobs** : nouvelle page `/jobs` pour travailler avec Maxlware — chaîne YouTube, Développement, Moeworth Studios et MTN (Maxlware Transportation Network). Aucune offre disponible pour le moment.
- **404** : nouvelle page « Erreur 404... Où étais-tu passé ?! » pour les adresses inconnues.
- **Légal** : ajout des « Mentions légales », avec des informations d’exemple à compléter. Dates mises à jour au 22/12/2026.
- **Expériences** : liens vers OVHcloud, Croix (59), ÉcoleDirecte Plus et EletrixCloud.
- **Navigation** : Jobs ajouté entre Playground et Légal.
- **Build** : AA9.

---

## Révisions — build AB1 (22/12/2026)

- **Freelance** : le questionnaire ne prend plus le focus au chargement ; la page s’ouvre de nouveau en haut.
- **404** : « Erreur 404... » en grand, avec « Où étais-tu passé ?! » en sous-titre.
- **Mentions légales** : informations réelles pour l’éditeur, le responsable de la publication et l’hébergement (OVHcloud).
- **Secret** : 10 clics de suite sur le logo Maxlware depuis l’accueil remplacent « Hej! » par « New Order » avec le son, jusqu’à la fin du son. Un faux succès Steam « Uber Eats à parlé » apparaît ensuite.
- **Build** : AB1.

---

## Révisions — build AB2 (22/12/2026)

- **Succès Steam** : notification refaite façon ancien popup Steam — fond sombre dégradé, carré blanc avec le logo Maxlware, texte simple.
- **Secret** : son Uber Eats raccourci à 10 secondes avec un fondu de sortie.
- **Build** : AB2.

---

## Révisions — build AB3 (22/12/2026)

- **Build** : AB3 (aucune autre modification).

---

## Révisions — build AB4 (26/12/2026)

- **Footer** : bannière Maxlware sous la phrase, version noire en mode clair et blanche en mode sombre.
- **Logos** : logo OVHcloud et icône ÉcoleDirecte Plus dans les expériences, à la place des icônes ; EletrixCloud garde son icône. Le bandeau des partenaires du héro affiche seulement les noms, sans icône.
- **Projets** : lien GitHub pour chaque projet (Zyntra, LexiARC, maxlware.com), ouvert dans un nouvel onglet.
- **Accueil** : bandeau d’annonce « Ouverture de mon nouveau portfolio ! » en haut de page.
- **News** : nouvelle page `/news` et article « MTR PCC, devenir régulateur sera sur Minecraft ! » avec deux vidéos et un lecteur maison.
- **Build** : AB4.

---

## 1. Objectif

Refaire le portfolio de zéro : nouvelle direction artistique, nouveau design, nouvelles images.
Deux priorités : les projets et les compétences.

Le site a un **mode clair** et un **mode sombre** `#121212`, il est **responsive**, utilisable sur ordinateur, tablette et téléphone.
Tout le texte utilise **Syne** : titres, sous-titres, gras, italique, texte courant.
Les icônes viennent de **Papicons** (icons.papillon.bzh).

---

## 2. Technique

**React + Vite + JavaScript, avec React Router. Validé.**

1. **Papicons est une librairie React** (`@getpapillon/papicons`, version 0.2.4). Les icônes restent nettes et colorables. Aucun PNG n'est distribué.
2. **Routes** : React Router gère `/projects` et `/legal/:slug` sans rechargement.
3. **Contenu centralisé** dans `src/data/`.

Points d'installation à prévoir :

- Papicons déclare `react-native` et `react-native-svg` en dépendances. Sur un projet web, l'installation utilise `npm install --legacy-peer-deps` si npm refuse les pairs. Le rendu web est du React + SVG standard, sans React Native.
- Si l'installation reste fragile, je copie uniquement les icônes SVG utilisées depuis le dépôt MIT Papicons. Les icônes restent des composants, jamais des fichiers image.
- Le dépôt du site reçoit un fichier `LICENSE` (MIT, © 2026 Maxlware) pour que les liens « Open Source » et « MIT » du footer pointent vers un fichier réel.
- Hébergement non choisi. Aucune publication sans ta demande.

Contraintes respectées :

- Toutes les **images** du site sont des **PNG** : logo, logotype, bannières, logos d'entreprise, algorigramme.
- Les **icônes Papicons** sont des composants, pas des fichiers image.
- Je ne compose aucune image nouvelle. Je peux recadrer, redimensionner ou inverser un fichier que tu fournis.

---

## 3. Direction artistique

### 3.1 Palette (mode clair)

| Rôle | Couleur | Usage |
| --- | --- | --- |
| Fond | `#F6F5F2` | Fond général, papier chaud |
| Surface | `#FFFFFF` | Cartes, header, panneaux |
| Encre | `#161616` | Texte, logo, boutons |
| Encre douce | `#6B6B6B` | Texte secondaire, dates |
| Trait | `#E4E2DC` | Bordures, séparateurs |
| Accent | `#2B3BFF` | Surlignage de « Hej! », liens actifs, focus |

L'encre `#161616` vient du logo fourni. Contraste texte/fond supérieur à 7:1.

### 3.2 Typographie — Syne

| Style | Taille (desktop → mobile) | Graisse | Détail |
| --- | --- | --- | --- |
| Titre héro « Hej! » | 160 px → 72 px | 800 | Interlettrage -0.03em |
| H1 de page | 64 px → 40 px | 800 | — |
| H2 de section | 40 px → 28 px | 700 | — |
| H3 (projet, document) | 24 px → 20 px | 700 | — |
| Sous-titre / chapô | 20 px → 18 px | 500 | Interligne 1.5 |
| Texte courant | 17 px → 16 px | 400 | Interligne 1.6, 65 à 75 caractères par ligne |
| Petit texte, date, badge | 14 px → 13 px | 500 | — |
| Gras | — | 700 | Mots clés |

- Police auto-hébergée : un seul fichier WOFF2 latin (`public/fonts/syne-latin.woff2`), graisses 400 à 800, `font-display: swap`. La licence OFL est dans `public/fonts/Syne-LICENSE.txt`. Repli : `system-ui, sans-serif`.
- **Italique** : Syne n'a pas de vraie italique. J'utilise une oblique synthétique légère (`font-synthesis: oblique 10deg`), seulement pour de courtes mentions. Dis-moi si tu préfères éviter l'italique et utiliser le gras à la place.

### 3.3 Grille, formes, ombres

- Contenu : 1200 px maximum. Marges : 24 px mobile, 48 px tablette, 64 px desktop.
- Grille 12 colonnes, gouttière 24 px.
- Rayons : 24 px grands blocs, 16 px cartes, 999 px pastilles et lien actif.
- Bordures 1 px « Trait ». Ombres légères `0 8px 30px rgba(22,22,22,.06)`.
- Boutons : fond encre + texte blanc, ou contour encre. Hauteur 44 px minimum.

### 3.4 Mouvement

- « Hej! » : fondu avec montée de 12 px, 500 ms, puis **surlignage animé** (trait d'accent balayé de gauche à droite, 700 ms).
- Bandeau de projets : défilement continu, 40 s par boucle, liste dupliquée, pause au survol. Vertical sur desktop, horizontal sur mobile.
- Sections : apparition 12 px, une fois par section.
- `prefers-reduced-motion` : animations coupées, contenu lisible.

### 3.5 Composants

Header, Footer, Hero, ProjectMarquee, SectionHeading, SkillItem, ExperienceCard, ContactBand, LegalRow, LegalArticle, SkipLink.

---

## 4. Header (identique sur toutes les pages)

- Fixe en haut, 72 px, fond translucide + flou, bordure basse.
- À gauche : **symbole du logo** (PNG fourni, recadré de ses marges transparentes), puis **logotype Maxlware** (PNG blanc inversé en `#161616`).
- À droite : `Accueil`, `Projets`, `News`, `Freelance`, `Statuts`, `Statistiques`, `Playground`, `Jobs`, `Légal`, puis le bouton de thème.
- Menu limité à la largeur de **5 liens au maximum**. Sur ordinateur et tablette, des flèches gauche et droite apparaissent selon les liens cachés, et le lien actif est recentré.
- Page active : pastille arrondie avec contour encre.
- Mobile (≤ 1000 px) : bouton Papicons `menu`, panneau plein écran, fermeture par `cross`, touche Échap et clic sur un lien.
- Lien d'évitement « Aller au contenu ».

---

## 5. Accueil `/`

- **Bandeau d’annonce** en haut de page, sous le header : « Ouverture de mon nouveau portfolio ! », un texte court et un lien vers `/news`.

### 5.1 Héro

- Deux colonnes sur ordinateur : **60 % de la largeur pour la vidéo, 40 % pour le bandeau de projets**. Hauteur visée : 70 à 75 % de la hauteur d'écran pour l'ensemble.
  Cette interprétation de « 60 % de l'écran » est à confirmer. Si tu voulais 60 % de la **hauteur** d'écran, le bandeau passe sous la vidéo.
- Colonne gauche : vidéo en boucle, sans son, lecture automatique, `playsinline`, coins 24 px, 16:9, voile léger pour la lisibilité.
  - Au centre : « **Hej!** », fondu puis surlignage animé.
  - En dessous : **3 logos d'entreprise** à l'horizontale (MoeWorth Studios, ÉcoleDirecte Plus, EletrixCloud), sur une plaque claire translucide.
  - Si la lecture auto est bloquée : image poster, aucun trou visuel.
- Colonne droite : **bandeau vertical des projets** qui monte de bas en haut, cartes 16:9 avec nom du projet, fondu en haut et en bas.
- Tablette : une colonne, vidéo pleine largeur, logos dessous, bandeau en dessous.
- Mobile : vidéo pleine largeur, logos en ligne avec repli, bandeau en défilement horizontal (hauteur 140 à 180 px). Rien n'est masqué.

### 5.2 « Qui suis-je ? »

- Titre de section à gauche (sticky sur desktop), texte de l'annexe 1.1 à droite, en 4 paragraphes.
- Aucune statistique inventée.

### 5.3 Compétences

Deux groupes : « Développement » et « Autres compétences ».
Une ligne par compétence : icône Papicons dans un carré arrondi, nom en Syne 700, description de l'annexe 1.2.

| Compétence | Icône Papicons |
| --- | --- |
| HTML & CSS | `code` |
| JavaScript | `bolt` |
| Python | `gears` |
| Node.js | `globe` |
| React Native & Expo | `apple` |
| Git & GitHub | `folder` |
| Hébergement & Infrastructure | `wifi` |
| UI/UX Design | `palette` |

Survol : barre d'accent à gauche et fond blanc. Mobile : une colonne.

### 5.4 Expériences

Le brief demande une séparation **professionnelle / non professionnelle**. Proposition de classement, à confirmer :

| Groupe affiché | Entrée | Badge |
| --- | --- | --- |
| Expérience professionnelle | MoeWorth Studios | Studio indépendant |
| Expérience non professionnelle | ÉcoleDirecte Plus | Projet indépendant |
| Expérience non professionnelle | EletrixCloud | Projet indépendant |

- Contenu de l'annexe 1.3 : nom, sous-titre, description.
- Deux sous-titres de section. Frise verticale avec pastilles sur desktop, cartes empilées sur mobile.

### 5.5 Bandeau de contact

- Bloc clair pleine largeur : surface blanche, bordure encre, coins 24 px. Aucun bloc sombre, le site reste clair.
- Titre « Une idée, un projet, une question ? » et une phrase courte.
- Trois liens : GitHub, Discord, Mail (annexe 1.4), icônes Papicons `link`, `text-bubble`, `mail`, ou PNG de marque si tu les fournis.
- « Gtihub » corrigé en « GitHub ».

---

## 6. Footer

- Texte Syne, 13 à 14 px, centré.
- Phrase : « Ce projet a été développé par Maxlware. Ce projet est Open Source sous la licence MIT ».
- Trois vrais liens dans la phrase :
  - « Maxlware » → `/`
  - « Open Source » → dépôt GitHub du projet
  - « MIT » → fichier `LICENSE` du dépôt
- J'ai corrigé « à été » en « a été » et « license » en « licence ». Si tu veux la phrase exacte d'origine, dis-le.
- Une bannière Maxlware est affichée sous la phrase : `footer-black.png` en mode clair, `footer-white.png` en mode sombre. Aucune mention de build dans le footer.

---

## 7. Projets `/projects`

- H1 « Projets » et une phrase d'introduction.
- Liste verticale, une ligne par projet : bannière PNG à gauche (16:9, environ 280 × 158 px, coins 16 px), nom, année en pastille, **description de 5 lignes** à droite.
- Tri du plus récent au plus ancien. Mobile : bannière pleine largeur au-dessus du texte.
- Projets : LexiARC, maxlware.com, Zyntra.
- **Descriptions** : l'annexe 1.5 donne une ligne par projet. J'écris les 5 lignes de chaque description, puis tu valides ou corriges. Je n'invente aucune fonctionnalité.
- **Années** : encore manquantes. Sans réponse au moment du build, la pastille affiche « Année à confirmer ».
- Chaque projet a un lien GitHub ouvert dans un nouvel onglet : `MoeWorth/Zyntra`, `maxlware-fr/LexiARC` et `maxlware-fr/maxlware.com`.

---

## 7bis. News `/news` et `/news/:slug`

- **News** : page `/news` avec la liste des articles (catégorie, date, titre, résumé, lien « Lire l’article »).
- **Article** : `/news/:slug` affiche l’article avec titre, date, temps de lecture, chapô, sections, listes, encadré et vidéos.
- **Premier article** : « MTR PCC, devenir régulateur sera sur Minecraft ! » (26/12/2026), sur l’addon Fabric MTR PCC de Moeworth Studios et Maxlware.
- **Vidéos** : deux captures de jeu compressées pour le web (`news-mtr-pcc-1.mp4`, `news-mtr-pcc-2.mp4`) avec un lecteur maison : lecture, barre de progression, son et plein écran, sans les contrôles du navigateur.

---

## 8. Légal `/legal`

- H1 « Informations légales » et une phrase d'introduction.
- Liste : **titre à gauche, date de dernière modification à droite**, icône `chevron-right`. Ligne cliquable, survol avec accent.
- Clic → `/legal/:slug` : lien retour, titre, date, texte. Largeur de lecture 760 px.

| Document | Route | Contenu |
| --- | --- | --- |
| Version du site | `/legal/version` | Maxlware XVZ, version 1.0.0, build AB4, tableau des canaux (production / test / beta) avec le canal actif |
| Mentions légales | `/legal/mentions` | Éditeur, responsable de publication, hébergement (OVHcloud), propriété intellectuelle et données personnelles |
| Licence du site et des librairies | `/legal/licence` | Site sous MIT + tableau des librairies (React, React Router, Vite, Papicons, Leaflet, Syne) avec licence et lien |
| Conditions d'utilisation | `/legal/conditions` | Objet, accès, propriété intellectuelle, liens externes, responsabilité, droit applicable |
| Politique de confidentialité | `/legal/confidentialite` | Aucun cookie, aucun formulaire, aucune mesure d'audience. Journaux de l'hébergeur mentionnés de façon neutre, l'hébergement n'est pas choisi. Droits RGPD et contact |
| Utilisation de l'intelligence artificielle | `/legal/ia` | Le code et certains textes ont été préparés avec l'aide d'outils d'IA, puis relus et validés par Maxlware. Aucun visuel généré par IA. À valider |
| Algorigramme du site | `/legal/algorigramme` | PNG fourni par toi, plus une liste textuelle équivalente |

- **Dates** : stockées dans `src/data/legal.js` au format JJ/MM/AAAA. Valeur initiale : date de livraison (12/12/2026). Chaque révision met à jour la date.
- **Algorigramme** : PNG affiché dans un cadre blanc, largeur maximale, défilement horizontal sur mobile. Liste ordonnée équivalente pour les lecteurs d'écran. Tant que le fichier manque, un cadre neutre affiche le nom attendu.
- Les textes sont rédigés par moi, puis relus par toi.

---

## 9. Contenus et données

| Fichier | Contenu |
| --- | --- |
| `src/data/site.js` | Nom, version, build, canal, URL du dépôt, mail, Discord |
| `src/data/projects.js` | Nom, année, description (5 lignes), bannière |
| `src/data/skills.js` | Groupe, nom, description, icône Papicons |
| `src/data/experiences.js` | Groupe professionnel ou non, nom, sous-titre, description |
| `src/data/legal.js` | Titre, route, date, blocs de texte, tableaux |
| `src/data/status.js` | Emplacements (carte), serveurs, Eggs, services et états |
| `src/data/freelance.js` | Étapes, livraisons, offres, points importants et questions du questionnaire étape par étape |
| `src/data/stats.js` | Résumé, visites par mois, pages les plus visitées, clics par élément, appareils et exports CSV/JSON indicatifs |
| `src/data/jobs.js` | Équipes (chaîne YouTube, Développement, Moeworth Studios, MTN) et offres, aucune disponible |
| `src/data/news.js` | Articles de la page News : titre, date, résumé, sections et vidéos |

Textes de l'annexe 1.1 à 1.4 repris mot pour mot, sauf corrections d'orthographe signalées.
Annexe 1.5 : descriptions de 5 lignes rédigées par moi, à valider.

---

## 10. Version, build, canaux

- Version : **1.0.0**, affichée sur `/legal/version`.
- Build : **AB4**. Chaque modification incrémente : AB5, …
- Canaux : `production`, `test`, `beta`. Le site public sera `production`. Le canal actif est défini dans `site.js` et affiché en pastille.
- Attribut `data-build="AB4"` sur la racine du document.

---

## 11. Images et médias

Détail complet dans `IMAGES-A-FOURNIR.txt`.

- **PNG uniquement** pour les images. Pas de SVG, JPG ni WebP.
- 2000 px de large maximum. Poids conseillé : 1,5 Mo par image, 500 Ko après optimisation. Je redimensionne les fichiers trop lourds, toujours en PNG.
- Vidéo : MP4 H.264, 10 à 15 s, sans son, 8 Mo maximum.

Fournis : symbole du logo (1000 × 1308, transparent), logotype Maxlware (1600 × 300, blanc, inversé en noir) et favicon.
Attendus : vidéo, 3 logos d'entreprise, 3 bannières, algorigramme PNG.
Aucun poster à fournir : un dégradé s'affiche avant le chargement de la vidéo. Les animations sont coupées si `prefers-reduced-motion` est actif.

---

## 12. Responsive

- Points de rupture : 480, 768, 1024, 1280, 1440 px.
- Test prévu : 360, 390, 768, 1024, 1440, 1920 px.
- Aucun défilement horizontal. Images fluides avec `width` et `height` déclarés.
- Tailles de texte fluides avec `clamp()`. Zones tactiles de 44 px minimum.
- Menu mobile fermable au clavier. Vidéo et bandeau allégés sur mobile.

## 13. Accessibilité

- Structure sémantique : `header`, `nav`, `main`, `section`, `footer`.
- Un seul `h1` par page, hiérarchie de titres correcte.
- `alt` sur chaque image utile, vide sur les images décoratives.
- Lien d'évitement, focus visible 2 px en accent, navigation clavier complète.
- Contraste minimum 4,5:1. Animations désactivables.
- Algorigramme : texte alternatif et liste équivalente.

## 14. Performance

- Images en `loading="lazy"` sauf le héro, versions légères en PNG.
- Vidéo avec `preload="metadata"` et poster.
- Une seule fonte variable, sous-ensemble latin, `font-display: swap`.
- Objectif : chargement utile sous 2 s sur une connexion correcte.

## 15. Référencement

- `lang="fr"`, titre et description uniques par page.
- Titres : `Accueil — Maxlware XVZ`, `Projets — Maxlware XVZ`, `News — Maxlware XVZ`, `Article — Maxlware XVZ`, `Freelance — Maxlware XVZ`, `Statuts — Maxlware XVZ`, `Statistiques — Maxlware XVZ`, `Playground — Maxlware XVZ`, `Jobs — Maxlware XVZ`, `Informations légales — Maxlware XVZ`, `Erreur 404 — Maxlware XVZ`.
- `theme-color` clair, Open Graph. Image de partage fournie par toi (facultative).
- Favicon : redimensionnement du logo fourni en 512 × 512, aucune création.

## 16. Arborescence

```
/
├─ index.html
├─ package.json
├─ vite.config.js
├─ LICENSE
├─ PLAN.md
├─ IMAGES-A-FOURNIR.txt
├─ public/
│  ├─ images/        (tous les PNG)
│  ├─ fonts/         (Syne latin + licence OFL)
│  ├─ video/         (hero.mp4, news-mtr-pcc-1.mp4, news-mtr-pcc-2.mp4)
│  ├─ sounds/        (uber-eats-new-order.mp3, steam-achievement.mp3)
│  └─ _redirects     (routes profondes sur hébergement statique)
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ styles/        tokens.css, app.css
   ├─ components/    Header, Footer, Hero, ProjectMarquee, SectionHeading, Skills,
   │                 Experiences, ContactBand, LegalRow, LegalArticle, SmartImage, PageMeta,
   │                 BriefForm, StatusBadge, StatusMap, BarChart, Toast, VideoPlayer
   ├─ pages/         Home, Projects, News, NewsArticle, Freelance, Status, Stats, Playground, Jobs, NotFound, Legal, LegalDocument
   ├─ utils/         clipboard.js, download.js, format.js
   └─ data/          site.js, projects.js, skills.js, experiences.js, legal.js, freelance.js,
                     status.js, stats.js, jobs.js, news.js
```

Routes inconnues : page 404 personnalisée.

## 17. Étapes

- [x] **M0 — Cadrage** : React validé, footer en texte, accent `#2B3BFF`, algorigramme en PNG, textes légaux rédigés par moi.
- [x] **M0 bis — Feu vert** : feu vert reçu, années, dépôt GitHub et pseudo Discord fournis.
- [ ] **Médias** : vidéo, logos d'entreprise, bannières et algorigramme encore à déposer. En attendant, le site affiche des cadres neutres avec le nom du fichier attendu.
- [x] **M1 — Socle** : Vite + React, routes, tokens, Syne, Papicons, header, footer, LICENSE.
- [x] **M2 — Accueil** : héro vidéo, « Hej! » animé, logos, bandeau, « Qui suis-je ? ».
- [x] **M3 — Accueil, suite** : compétences, expériences, contact.
- [x] **M4 — Projets** : descriptions de 5 lignes, bannières, années.
- [x] **M5 — Légal** : liste, six documents, algorigramme PNG, page version.
- [x] **M6 — Finitions** : accessibilité, responsive, SEO, poids des médias.
- [x] **M7 — Livraison** : build AA7, vérifications, aperçu local.
- [x] **M8 — Statistiques et Playground** : pages Statistiques et Playground, header limité à 5 liens avec flèches, build AA8.
- [x] **M9 — Statuts, Jobs, 404 et mentions légales** : refonte des statuts avec Strasbourg, questionnaire Freelance étape par étape, pages Jobs et 404, mentions légales d’exemple, liens des expériences, build AA9.
- [x] **M10 — Ajustements et secret** : retour en haut sur Freelance, nouvelle 404, mentions légales complètes, secret « New Order » et succès Steam, build AB1.
- [x] **M11 — Succès Steam et son** : notification façon ancien popup Steam, son Uber Eats à 10 secondes, build AB2.
- [x] **M12 — Build AB3** : incrément du build, sans autre modification.
- [x] **M13 — News, logos et bannières** : footer avec bannière, logos OVHcloud et ÉcoleDirecte Plus, liens GitHub des projets, bandeau d’accueil, page News avec l’article MTR PCC et deux vidéos, build AB4.

Chaque étape se termine par un build qui passe.

## 18. Vérifications avant livraison

1. Build de production sans erreur.
2. Serveur de développement sur `127.0.0.1` et aperçu.
3. Aucun débordement aux six largeurs testées.
4. Navigation clavier sur les pages principales.
5. Vidéo : boucle, sans son, poster si blocage.
6. Liens du footer et de contact testés.
7. Textes légaux relus par toi, descriptions de projets validées.
8. Version et build cohérents sur `/legal/version`.

## 19. Points d'attention

1. **Algorigramme PNG** : un schéma large devient petit sur téléphone. Défilement horizontal et liste équivalente prévus.
2. **Poids des PNG** : je réduis les fichiers trop lourds, sans changer de format.
3. **Autoplay** : iOS en économie d'énergie bloque la lecture. Le poster extrait de la vidéo garde un rendu propre.
4. **Papicons** : pairs React Native à contourner, sinon copie des SVG MIT nécessaires.
5. **Syne sans italique** : oblique synthétique ou gras, à confirmer.
6. **Logos d'entreprise** : ton accord est nécessaire pour les afficher.
7. **Contenus manquants** : années, URL du dépôt, pseudo Discord, hébergement.

## 20. Décisions et informations restantes

Décisions validées :

| Sujet | Choix |
| --- | --- |
| Stack | React + Vite + JavaScript, React Router |
| Vidéo du héro | MP4 fourni par toi |
| Header | Symbole + logotype inversé en noir |
| Trois logos | MoeWorth Studios, ÉcoleDirecte Plus, EletrixCloud |
| Textes légaux | Rédigés par moi, relus par toi |
| Algorigramme | PNG fourni |
| Accent | `#2B3BFF` |
| Footer | Texte Syne, trois vrais liens |

Informations reçues : années (Zyntra mai 2026, LexiARC janvier 2026, maxlware.com décembre 2025), dépôt `github.com/maxlware-fr/maxlware.com`, pseudo Discord `maxlware.com`, favicon.

Points encore ouverts :

1. Médias : vidéo, logos d'entreprise, bannières, algorigramme.
2. Hébergement, pour compléter la politique de confidentialité.
3. Le footer corrige « à été » en « a été » et « license » en « licence ». Si tu veux la phrase d'origine, dis-le.
4. Le pseudo Discord n'est pas une URL : le site propose de le copier. Une invitation Discord serait plus directe.

## 21. Hors périmètre

Pas de blog, pas de formulaire, pas de base de données, pas d'administration, pas de compte, pas de cookies, pas de mesure d'audience, pas de mode sombre, pas de version anglaise, pas de déploiement sans demande.
