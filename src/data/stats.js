export const statsNotice =
  'Ces chiffres sont fictifs et ne reflètent pas la réalité. Ils servent seulement à montrer le rendu de la page en attendant la mise en place du backend. Aucun cookie ni outil de mesure n’est installé sur le site.';

export const statsSummary = [
  { id: 'visits', label: 'Visites', value: 13480, hint: 'Sur les 12 derniers mois' },
  { id: 'visitors', label: 'Visiteurs uniques', value: 4920, hint: 'Estimation des personnes différentes' },
  { id: 'views', label: 'Pages vues', value: 15100, hint: 'Toutes les pages du site' },
  { id: 'clicks', label: 'Clics', value: 9640, hint: 'Liens et boutons suivis' },
];

export const monthlyVisits = [
  { label: 'Janvier 2026', axis: 'Janv.', initial: 'J', value: 620 },
  { label: 'Février 2026', axis: 'Févr.', initial: 'F', value: 710 },
  { label: 'Mars 2026', axis: 'Mars', initial: 'M', value: 840 },
  { label: 'Avril 2026', axis: 'Avr.', initial: 'A', value: 960 },
  { label: 'Mai 2026', axis: 'Mai', initial: 'M', value: 1180 },
  { label: 'Juin 2026', axis: 'Juin', initial: 'J', value: 1340 },
  { label: 'Juillet 2026', axis: 'Juil.', initial: 'J', value: 1120 },
  { label: 'Août 2026', axis: 'Août', initial: 'A', value: 980 },
  { label: 'Septembre 2026', axis: 'Sept.', initial: 'S', value: 1210 },
  { label: 'Octobre 2026', axis: 'Oct.', initial: 'O', value: 1420 },
  { label: 'Novembre 2026', axis: 'Nov.', initial: 'N', value: 1560 },
  { label: 'Décembre 2026', axis: 'Déc.', initial: 'D', value: 1540 },
];

export const topPages = [
  { label: 'Accueil', path: '/', value: 6120 },
  { label: 'Projets', path: '/projects', value: 3480 },
  { label: 'Freelance', path: '/freelance', value: 2140 },
  { label: 'Statuts', path: '/status', value: 1390 },
  { label: 'Playground', path: '/playground', value: 820 },
  { label: 'Statistiques', path: '/stats', value: 610 },
  { label: 'Légal', path: '/legal', value: 540 },
];

export const clicksByElement = [
  { label: 'Liens de projets', value: 3240 },
  { label: 'Liens de contact', value: 1980 },
  { label: 'Copie du lien du site', value: 1760 },
  { label: 'Liens Freelance', value: 1420 },
  { label: 'Liens légaux', value: 780 },
  { label: 'Liens Statuts', value: 460 },
];

export const devices = [
  { label: 'Ordinateur', value: 7818 },
  { label: 'Téléphone', value: 4853 },
  { label: 'Tablette', value: 809 },
];

const sum = (items) => items.reduce((total, item) => total + item.value, 0);
const totalVisits = sum(monthlyVisits);
const totalViews = sum(topPages);
const totalClicks = sum(clicksByElement);

export const roundShare = (value, total) => (total > 0 ? Math.round((value / total) * 1000) / 10 : 0);

const csvCell = (value) => {
  const text = value === null || value === undefined ? '' : String(value);
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export function buildStatsCsv() {
  const rows = [['categorie', 'libelle', 'valeur', 'part_pourcent']];

  statsSummary.forEach(({ label, value }) => rows.push(['Résumé', label, value, '']));
  monthlyVisits.forEach(({ label, value }) =>
    rows.push(['Visites par mois', label, value, roundShare(value, totalVisits)]),
  );
  topPages.forEach(({ label, value }) =>
    rows.push(['Pages les plus visitées', label, value, roundShare(value, totalViews)]),
  );
  clicksByElement.forEach(({ label, value }) =>
    rows.push(['Clics par élément', label, value, roundShare(value, totalClicks)]),
  );
  devices.forEach(({ label, value }) =>
    rows.push(['Appareils', label, value, roundShare(value, totalVisits)]),
  );

  return `\uFEFF${rows.map((row) => row.map(csvCell).join(',')).join('\r\n')}\r\n`;
}

export function buildStatsJson() {
  return {
    titre: 'Statistiques — Maxlware XVZ',
    nature: 'Données indicatives et fictives',
    avertissement: statsNotice,
    resume: statsSummary.map(({ id, label, value, hint }) => ({
      id,
      libelle: label,
      valeur: value,
      detail: hint,
    })),
    visites_par_mois: monthlyVisits.map(({ label, value }) => ({
      libelle: label,
      visites: value,
      part_pourcent: roundShare(value, totalVisits),
    })),
    pages_les_plus_visitees: topPages.map(({ label, path, value }) => ({
      libelle: label,
      chemin: path,
      vues: value,
      part_pourcent: roundShare(value, totalViews),
    })),
    clics_par_element: clicksByElement.map(({ label, value }) => ({
      libelle: label,
      clics: value,
      part_pourcent: roundShare(value, totalClicks),
    })),
    appareils: devices.map(({ label, value }) => ({
      libelle: label,
      visites: value,
      part_pourcent: roundShare(value, totalVisits),
    })),
  };
}
