export const newsArticles = [
  {
    slug: 'mtr-pcc',
    title: 'MTR PCC, devenir régulateur sera sur Minecraft !',
    date: '2026-12-26',
    dateLabel: '26 décembre 2026',
    category: 'Minecraft',
    readingTime: '6 min',
    cover: '/images/news-mtr-pcc-1.png',
    coverAlt: 'Rame MTR à quai sur le serveur MTN dans Minecraft',
    excerpt:
      'Prendre les commandes d’un réseau de métro depuis son navigateur, en pleine partie : c’est ce que permet MTR PCC, l’addon de Moeworth Studios et Maxlware pour Minecraft Transit Railway.',
    lead:
      'Et si vous pouviez vous glisser dans la peau d’un régulateur de métro… sans quitter Minecraft ? MTR PCC, l’addon de Moeworth Studios et Maxlware pour Minecraft Transit Railway, ajoute un vrai poste de commandement centralisé au jeu. Le but : superviser une ligne, suivre les rames en direct et prendre la main depuis un simple navigateur.',
    blocks: [
      { type: 'h2', text: 'Un PCC, c’est quoi ?' },
      {
        type: 'p',
        text: 'Dans le ferroviaire, un PCC est un poste de commandement centralisé : la salle depuis laquelle les régulateurs supervisent une ligne, suivent les trains et prennent la main quand la situation le demande. MTR PCC transpose cette idée dans Minecraft. Le mod fonctionne en client et en serveur, en solo comme en multijoueur, et synchronise l’état des lignes, des rames et des postes de commandement entre le serveur et le navigateur du joueur.',
      },
      {
        type: 'p',
        text: 'Le projet est un addon Fabric pour Minecraft 1.20.1, construit au-dessus de Minecraft Transit Railway (MTR) 4.0.2-hotfix-1. Il ne réimplémente ni les rames ni les voies : il se branche sur celles de MTR et ajoute la couche de supervision par-dessus. Le mod est signé Moeworth Studios (auteur) et Maxlware (co-auteur), en version 1.2.0-release.',
      },
      { type: 'h2', text: 'Ce que le régulateur peut faire' },
      { type: 'p', text: 'Une fois en main, MTR PCC donne accès à une vraie boîte à outils :' },
      {
        type: 'list',
        items: [
          'Des lignes PCC : une ligne correspond à la boucle de service d’un dépôt, avec les routes aller et retour et leur retournement, détectée automatiquement.',
          'Des noms de rames automatiques : un préfixe choisi par le joueur pour chaque ligne (par exemple VAL-1-), puis un numéro tiré au hasard entre 11 et 9999. Deux lignes ne peuvent pas partager le même préfixe, donc chaque nom est unique sur tout le réseau.',
          'Une fiche complète par rame avec /mtrpcc rame <nom> : état, station actuelle, prochaine station et temps d’arrivée estimé, vitesse, retard, type de rame MTR, passagers, kilométrage et dépôt.',
          'Un kilométrage tenu par le mod, cumulé le long des rails et sauvegardé avec le monde.',
          'Des actions directes : arrêter ou démarrer une rame ou toute la ligne, ouvrir les portes, arrêter au prochain quai, arrêt d’urgence, retour au dépôt, déploiement forcé d’une rame et vitesse maximale personnalisée.',
        ],
      },
      {
        type: 'video',
        src: '/video/news-mtr-pcc-1.mp4',
        poster: '/images/news-mtr-pcc-1.png',
        title: 'Démonstration en jeu — le PCC activé sur la ligne TR5',
        caption:
          'Sur le serveur MTN, la ligne TR5 « Lille - Porte de Douai » passe en mode PCC : les rames attendent le départ et le régulateur prend la main.',
        durationLabel: '3:09',
      },
      { type: 'h2', text: 'Le dashboard, la salle de contrôle dans le navigateur' },
      {
        type: 'p',
        text: 'Le cœur du mod, c’est son dashboard web local. Un clic droit avec le Contrôleur PCC ou la commande /mtrpcc dashboard démarre un petit serveur HTTP sur 127.0.0.1 (port 8899) et affiche un lien cliquable dans le chat. La page est embarquée dans le mod : aucune bibliothèque externe, aucun CDN, aucun accès Internet. Le serveur écoute uniquement en local, avec un jeton aléatoire régénéré à chaque lancement du jeu.',
      },
      {
        type: 'p',
        text: 'La carte montre le tracé réel des rails MTR, les quais, les dépôts et les rames animées deux fois par seconde, avec un code couleur par état : en ligne, à quai, arrêtée par le PCC, en retournement ou en arrêt d’urgence. On zoome à la molette, on se déplace à la souris, on recadre tout le réseau d’un bouton. Un clic sur une rame ouvre son panneau de contrôle sans quitter la carte.',
      },
      {
        type: 'list',
        items: [
          'Tout arrêter / Tout démarrer : la même consigne appliquée à toutes les rames en service de la ligne.',
          'Arrêt d’urgence : freinage maximal, avec immobilisation garantie en 5 secondes.',
          'Mode test : les rames circulent et ouvrent leurs portes, mais les portes palières des quais de la ligne restent fermées.',
          'Stations non desservies : la rame ralentit à 20 km/h, ne s’arrête pas et n’ouvre pas ses portes, dans les deux sens.',
          'Cadence des rames : un horaire PCC heure par heure, avec une barre de 0 à 30 minutes entre deux rames, calé sur l’heure réelle de Paris. À 0, plus aucune rame ne part et les rames vides rentrent au dépôt.',
          'Sécurité : le serveur redemande à chaque commande si le joueur est opérateur (permission niveau 2 ou plus) et journalise chaque action. Le dashboard n’est qu’une télécommande ; l’autorité reste côté serveur.',
        ],
      },
      { type: 'h2', text: 'Des annonces sonores et des écrans dans le monde' },
      {
        type: 'p',
        text: 'MTR PCC gère aussi le son. Chaque ligne a ses propres annonces, importées en .ogg, .wav ou .mp3 (le MP3 est converti automatiquement) : prochaine station, correspondances, terminus, arrêt PCC, stations non desservies, retards, annulations, changement de quai ou encore activation du PCC. Les annonces automatiques ne s’adressent qu’aux voyageurs de la rame concernée. Les annonces de station passent par des enceintes posées sur les quais, avec un jingle, un volume et une portée réglables de 12 à 96 blocs. Un mode « From Scratch », qui assemble les annonces par événements, est encore en développement.',
      },
      {
        type: 'p',
        text: 'En plus du dashboard, le mod ajoute des écrans PCC directement dans le monde. Le principe : assembler des blocs-écran au pinceau, jusqu’à 16×9 blocs, pour afficher en direct les stations, le tracé de la ligne et les rames. Un bandeau d’alertes passe au rouge quand une rame est arrêtée par le PCC, en arrêt d’urgence, bloquée hors station ou très en retard. Un onglet créatif dédié regroupe le contrôleur, le pinceau, l’écran et l’enceinte.',
      },
      {
        type: 'video',
        src: '/video/news-mtr-pcc-2.mp4',
        poster: '/images/news-mtr-pcc-2.png',
        title: 'À bord : circulation, gares et annonces',
        caption:
          'Vue depuis une rame sur le réseau MTN : arrivée en gare, ouverture des portes et annonces sonores déclenchées par le PCC.',
        durationLabel: '7:06',
      },
      { type: 'h2', text: 'Comment devenir régulateur ?' },
      { type: 'p', text: 'Pour essayer MTR PCC, il faut :' },
      {
        type: 'list',
        items: [
          'Minecraft 1.20.1 avec Fabric Loader 0.14.21 ou plus récent et Fabric API 0.92.x.',
          'Minecraft Transit Railway (MTR) 4.0.2-hotfix-1.',
          'Le fichier mtrpcc-1.2.0-release.jar, installé sur le serveur et chez les joueurs qui veulent le dashboard ou le mode test. En solo, une seule installation suffit.',
        ],
      },
      {
        type: 'p',
        text: 'Ensuite, une commande suffit : /mtrpcc dashboard (ou le Contrôleur PCC en clic droit). Le mod affiche l’adresse locale à ouvrir dans le navigateur. Le navigateur ne s’ouvre jamais tout seul : le joueur garde la main. Côté accès, seul un opérateur du serveur (permission niveau 2 ou plus) peut utiliser le PCC.',
      },
      {
        type: 'note',
        text: 'MTR PCC est en développement actif. Certaines fonctionnalités restent à confirmer en jeu, comme la persistance des noms de rames après un redémarrage, et les annonces « From Scratch » sont encore en test.',
      },
      { type: 'h2', text: 'La suite' },
      {
        type: 'p',
        text: 'Avec cette version 1.2.0-release, MTR PCC passe du simple contrôle de rames à une vraie supervision de ligne : carte du réseau, cadence, annonces, enceintes, écrans et sécurité. Devenir régulateur n’a jamais été aussi simple… il suffit d’ouvrir Minecraft.',
      },
      { type: 'p', text: 'Bon jeu, et bonne régulation !' },
    ],
  },
];

export const getArticle = (slug) => newsArticles.find((article) => article.slug === slug);
