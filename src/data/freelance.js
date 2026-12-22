export const processSteps = [
  {
    number: '01',
    title: 'Écoute et cadrage',
    text: "On échange sur ton idée, ton public et tes contraintes. Je reformule le besoin et je définis le périmètre du projet.",
  },
  {
    number: '02',
    title: 'Conception',
    text: "Je prépare l’arborescence, les maquettes et les choix techniques. Tu valides la direction avant que je commence à coder.",
  },
  {
    number: '03',
    title: 'Développement',
    text: "Je construis le projet par étapes. Tu vois l’avancement à chaque jalon et tu peux ajuster le contenu.",
  },
  {
    number: '04',
    title: 'Tests et livraison',
    text: "Je teste le rendu sur ordinateur et sur téléphone, puis je mets le projet en ligne et je te transmets les accès.",
  },
];

export const deliveries = [
  {
    title: 'Le projet en ligne',
    text: 'Le site ou l’application est déployé et prêt à être utilisé.',
  },
  {
    title: 'Le code source',
    text: 'Les fichiers du projet, rangés et expliqués pour pouvoir évoluer.',
  },
  {
    title: 'Les accès',
    text: 'Les comptes et les clés nécessaires pour gérer le domaine et l’hébergement.',
  },
  {
    title: 'Les explications',
    text: 'Une note courte pour savoir modifier le contenu et relancer le projet.',
  },
];

export const offers = [
  {
    name: 'Site vitrine',
    price: 'Sur devis',
    summary: 'Pour présenter une activité, un projet ou un portfolio.',
    items: ['Design sur mesure', 'Adapté au téléphone et à l’ordinateur', 'Mise en ligne incluse'],
  },
  {
    name: 'Application web',
    price: 'Sur devis',
    summary: 'Pour un outil qui gère des comptes, des données ou des fonctions précises.',
    items: ['Fonctionnalités au périmètre validé', 'Interface claire et rapide', 'Base technique prévue pour évoluer'],
  },
  {
    name: 'Maintenance et évolutions',
    price: 'Sur devis',
    summary: 'Pour faire vivre un projet déjà en ligne.',
    items: ['Corrections de bugs', 'Mises à jour', 'Ajout de pages ou de fonctions'],
  },
];

export const importantPoints = [
  {
    title: 'Un seul interlocuteur',
    text: 'Je conçois et développe seul mes projets. Tu échanges directement avec moi, par mail.',
  },
  {
    title: 'Un périmètre clair',
    text: 'Le contenu, les fonctionnalités et le prix sont fixés avant le début du travail.',
  },
  {
    title: 'Des délais réalistes',
    text: 'Ils dépendent de la complexité du projet et de la rapidité de tes retours.',
  },
  {
    title: 'Après la livraison',
    text: 'Je reste disponible pour corriger les problèmes et faire évoluer le projet.',
  },
];

export const briefQuestions = [
  {
    id: 'requestType',
    type: 'choice',
    question: 'Quel type de demande as-tu ?',
    options: ['Création d’un site', 'Création d’une application', 'Maintenance ou évolution', 'Autre demande'],
  },
  {
    id: 'projectType',
    type: 'choice',
    question: 'Quel type de projet est concerné ?',
    options: ['Site vitrine', 'Portfolio', 'Application web', 'Outil sur mesure', 'Autre'],
  },
  {
    id: 'budget',
    type: 'choice',
    question: 'Quel budget as-tu prévu ?',
    options: ['Moins de 500 €', '500 € à 1 000 €', '1 000 € à 2 500 €', 'Plus de 2 500 €', 'Je ne sais pas encore'],
  },
  {
    id: 'date',
    type: 'date',
    question: 'Pour quand souhaites-tu la livraison ?',
    hint: 'Facultatif : tu peux laisser ce champ vide.',
    optional: true,
  },
  {
    id: 'name',
    type: 'text',
    question: 'Comment t’appelles-tu ?',
    placeholder: 'Ton nom ou ton pseudo',
    autoComplete: 'name',
  },
  {
    id: 'email',
    type: 'email',
    question: 'À quelle adresse mail puis-je te répondre ?',
    placeholder: 'ton@adresse.fr',
    autoComplete: 'email',
  },
  {
    id: 'description',
    type: 'textarea',
    question: 'Décris ton projet en quelques phrases.',
    placeholder: 'Ce que tu veux créer, pour qui, et ce qui est important pour toi.',
  },
];
