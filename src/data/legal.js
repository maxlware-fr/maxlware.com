const UPDATED = '22/12/2026';

export const legalDocuments = [
  {
    slug: 'version',
    title: 'Version du site',
    updated: UPDATED,
    summary: 'Version publiée, build et canaux de diffusion de Maxlware XVZ.',
    blocks: [
      {
        type: 'p',
        text: 'Maxlware XVZ est le nom du projet de ce site. Cette page indique la version publiée, le numéro de build et le canal de diffusion.',
      },
      { type: 'version' },
      { type: 'h2', text: 'Les canaux de version' },
      {
        type: 'p',
        text: 'Un canal indique le niveau de stabilité de la version diffusée. Un seul canal est actif à la fois.',
      },
      { type: 'channels' },
      {
        type: 'p',
        text: "Chaque modification du site incrémente le build : AA1, AA2, puis AB1 après AA9. Le numéro de version change seulement pour une évolution majeure du site.",
      },
      { type: 'note', text: 'La pastille de cette page indique le canal actif de la version que tu consultes.' },
    ],
  },
  {
    slug: 'mentions',
    title: 'Mentions légales',
    updated: UPDATED,
    summary: 'Éditeur, responsable de publication et hébergeur du site.',
    blocks: [
      { type: 'h2', text: 'Éditeur du site' },
      {
        type: 'list',
        items: ['Nom ou pseudonyme : Maxlware', 'Statut : Particulier', 'Adresse mail : contact@maxlware.com'],
      },
      { type: 'h2', text: 'Responsable de la publication' },
      {
        type: 'p',
        text: 'Maxlware, joignable à contact@maxlware.com.',
      },
      { type: 'h2', text: 'Hébergement' },
      {
        type: 'list',
        items: [
          'Hébergeur : OVHcloud',
          'Adresse : 2 rue Kellermann - 59100 Roubaix - France',
          'Site : https://www.ovhcloud.com/fr/',
        ],
      },
      { type: 'h2', text: 'Propriété intellectuelle' },
      {
        type: 'p',
        text: 'Le contenu de ce site (textes, visuels, logo) appartient à Maxlware, sauf mention contraire. Le code source est publié sous licence MIT.',
      },
      { type: 'h2', text: 'Données personnelles' },
      {
        type: 'p',
        text: 'Le site ne collecte aucune donnée personnelle et n’utilise aucun cookie. Pour en savoir plus, consulte la politique de confidentialité.',
      },
    ],
  },
  {
    slug: 'licence',
    title: 'Licence du site et des librairies',
    updated: UPDATED,
    summary: 'Le site est publié sous licence MIT. Les librairies et la police ont leurs propres licences.',
    blocks: [
      {
        type: 'p',
        text: 'Le site Maxlware XVZ est un projet open source publié sous la licence MIT. Le texte complet se trouve dans le fichier LICENSE du dépôt GitHub.',
      },
      { type: 'h2', text: 'Ce que permet la licence MIT' },
      {
        type: 'list',
        items: [
          'Utiliser, copier, modifier et distribuer le code, y compris à des fins commerciales.',
          'Conserver la mention de copyright et le texte de la licence dans toute copie.',
          "Utiliser le code sans garantie : l'auteur n'est pas responsable des dommages liés à son usage.",
        ],
      },
      { type: 'h2', text: 'Librairies et ressources' },
      { type: 'libraries' },
      {
        type: 'p',
        text: 'Le logo, le logotype, les bannières et les visuels des projets restent la propriété de Maxlware. Les logos des entreprises citées appartiennent à leurs propriétaires respectifs.',
      },
      { type: 'note', text: 'Dépôt du site : github.com/maxlware-fr/maxlware.com' },
    ],
  },
  {
    slug: 'conditions',
    title: "Conditions d'utilisation",
    updated: UPDATED,
    summary: "Les règles d'accès et d'utilisation du site.",
    blocks: [
      {
        type: 'p',
        text: "Ce site est un portfolio personnel. Les conditions ci-dessous décrivent les règles d'accès et d'utilisation.",
      },
      { type: 'h2', text: 'Objet' },
      {
        type: 'p',
        text: "Le site présente mes projets, mes compétences et mes moyens de contact. Il n'héberge aucun service en ligne et ne permet aucune transaction.",
      },
      { type: 'h2', text: 'Accès' },
      {
        type: 'p',
        text: 'Le site est accessible gratuitement, sans compte. Je peux le modifier, le suspendre ou retirer du contenu à tout moment.',
      },
      { type: 'h2', text: 'Propriété intellectuelle' },
      {
        type: 'p',
        text: "Le design, les textes et les visuels sont protégés par le droit d'auteur. Le code source est disponible sous licence MIT. Toute réutilisation du contenu qui n'est pas du code demande mon accord écrit.",
      },
      { type: 'h2', text: 'Liens externes' },
      {
        type: 'p',
        text: 'Les liens vers GitHub, Discord et les autres services externes ne sont pas sous mon contrôle. Leurs propres conditions s’appliquent.',
      },
      { type: 'h2', text: 'Responsabilité' },
      {
        type: 'p',
        text: "Le site est fourni en l'état, sans garantie de disponibilité ni d'exactitude. Je ne peux pas être tenu responsable d'un dommage causé par son utilisation.",
      },
      { type: 'h2', text: 'Droit applicable' },
      { type: 'p', text: 'Les présentes conditions suivent le droit français.' },
    ],
  },
  {
    slug: 'confidentialite',
    title: 'Politique de confidentialité',
    updated: UPDATED,
    summary: 'Aucun cookie, aucune mesure d’audience. Les détails du traitement des données.',
    blocks: [
      {
        type: 'p',
        text: 'Cette page explique quelles données le site traite. Le site est conçu pour en collecter le moins possible.',
      },
      { type: 'h2', text: 'Données collectées' },
      {
        type: 'p',
        text: "Aucun cookie, aucune donnée personnelle et aucun outil de mesure d'audience. Il n'y a ni compte ni profil. Le questionnaire de la page Freelance prépare un message dans ton navigateur : rien n'est envoyé tant que tu ne l'envoies pas toi-même.",
      },
      { type: 'h2', text: "Journaux de l'hébergeur" },
      {
        type: 'p',
        text: "Le site est hébergé par un prestataire technique. Comme tout serveur web, celui-ci peut enregistrer des journaux de connexion : adresse IP, date, page demandée et navigateur. Ces journaux servent à la sécurité et au fonctionnement du service. Je ne les exploite pas.",
      },
      { type: 'h2', text: 'Prise de contact' },
      {
        type: 'p',
        text: 'Si tu écris à contact@maxlware.com, ton adresse et ton message servent uniquement à te répondre. Je les supprime quand l’échange n’est plus nécessaire.',
      },
      { type: 'h2', text: 'Tes droits' },
      {
        type: 'p',
        text: "Tu peux demander l'accès, la rectification ou la suppression des données que tu m'as envoyées, en écrivant à contact@maxlware.com.",
      },
    ],
  },
  {
    slug: 'ia',
    title: "Utilisation de l'intelligence artificielle",
    updated: UPDATED,
    summary: "Ce qui est réalisé avec l'aide d'outils d'IA, et ce qui ne l'est pas.",
    blocks: [
      {
        type: 'p',
        text: "Ce site est conçu et développé par Maxlware, avec l'aide d'outils d'intelligence artificielle.",
      },
      { type: 'h2', text: "Ce qui utilise l'IA" },
      {
        type: 'list',
        items: [
          "L'assistance au code : recherche, refactorisation et vérification.",
          'La rédaction de certains textes, relus et validés avant publication.',
        ],
      },
      { type: 'h2', text: "Ce qui n'utilise pas l'IA" },
      {
        type: 'list',
        items: [
          'Les images, le logo, le logotype et les bannières du site.',
          'Les choix de design, de contenu et de publication.',
          'Les décisions techniques et la validation du résultat.',
        ],
      },
      {
        type: 'p',
        text: "L'IA sert d'assistant. Elle ne publie rien seule et ne remplace pas la relecture humaine.",
      },
      {
        type: 'note',
        text: "Cette page décrit l'usage réel des outils d'IA sur ce site. Elle est mise à jour si cet usage change.",
      },
    ],
  },
  {
    slug: 'algorigramme',
    title: 'Algorigramme du site',
    updated: UPDATED,
    summary: 'Le schéma des pages et des chemins de navigation.',
    blocks: [
      {
        type: 'p',
        text: 'Ce schéma présente les pages du site et les chemins entre elles. Le header est présent sur toutes les pages.',
      },
      { type: 'algorigramme' },
      { type: 'h2', text: 'Lecture textuelle du schéma' },
      {
        type: 'list',
        ordered: true,
        items: [
          "Le visiteur arrive sur l'accueil. Il peut y lire la présentation, les compétences, les expériences et les contacts.",
          'Le lien Projets mène à la liste des projets. Chaque projet affiche sa bannière, son année et sa description.',
          'Freelance présente la méthode, les livraisons, les offres et un questionnaire étape par étape pour préparer une demande par mail.',
          'Statuts affiche l’état des serveurs de Strasbourg et de Paris, des services et des incidents.',
          'Statistiques présente des chiffres indicatifs sous forme de graphiques, avec un export CSV ou JSON. Playground annonce les petits projets à venir.',
          'Jobs regroupe les demandes pour la chaîne YouTube, le développement, Moeworth Studios et MTN. Aucune offre n’est disponible pour le moment.',
          'Le lien Légal mène à la liste des sept documents, dont les mentions légales.',
          'Un clic sur un document ouvre sa page. Le lien retour ramène à la liste.',
          "Une route inconnue affiche la page 404, avec un lien pour revenir à l'accueil.",
        ],
      },
      { type: 'note', text: 'Le schéma est une image PNG. La liste ci-dessus en donne le contenu.' },
    ],
  },
];

export const libraries = [
  { name: 'React', version: '19.3.1', license: 'MIT', url: 'https://react.dev' },
  { name: 'React Router', version: '7.18.7', license: 'MIT', url: 'https://reactrouter.com' },
  { name: 'Vite', version: '8.4.2', license: 'MIT', url: 'https://vite.dev' },
  { name: '@vitejs/plugin-react', version: '6.3.1', license: 'MIT', url: 'https://github.com/vitejs/vite-plugin-react' },
  { name: 'Papicons', version: '0.2.4', license: 'MIT', url: 'https://icons.papillon.bzh' },
  { name: 'Leaflet', version: '1.9.4', license: 'BSD-2-Clause', url: 'https://leafletjs.com' },
  { name: 'Syne', version: 'variable', license: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/Syne' },
  { name: 'Vince Linise (inspiration de structure)', version: '—', license: 'MIT', url: 'https://vincelinise.com/' },
];

export const getLegalDocument = (slug) => legalDocuments.find((document) => document.slug === slug);
