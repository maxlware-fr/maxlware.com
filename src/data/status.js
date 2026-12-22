export const statusList = [
  { id: 'operational', label: 'Opérationnel', description: 'Le service fonctionne normalement.' },
  { id: 'maintenance', label: 'Maintenance', description: 'Une intervention planifiée est en cours.' },
  { id: 'degraded', label: 'Dégradé', description: 'Le service fonctionne, mais avec des ralentissements ou des limites.' },
  { id: 'incident', label: 'Incident', description: 'Le service rencontre un problème et ne fonctionne pas correctement.' },
  { id: 'offline', label: 'Hors-ligne', description: 'Le service est arrêté ou inaccessible.' },
];

export const getStatus = (id) => statusList.find((status) => status.id === id) ?? statusList[0];

export const locations = [
  {
    id: 'strasbourg',
    city: 'Strasbourg',
    prefix: 'STG',
    region: 'Grand Est',
    lat: 48.5734,
    lng: 7.7521,
    role: 'Serveur principal',
    status: 'operational',
  },
  {
    id: 'paris',
    city: 'Paris',
    prefix: 'CDG',
    region: 'Île-de-France',
    lat: 48.8566,
    lng: 2.3522,
    role: 'Serveur secondaire',
    status: 'operational',
  },
];

export const servers = [
  {
    id: 'STG-01',
    name: 'Serveur principal',
    prefix: 'STG',
    location: 'Strasbourg',
    role: 'Sites, API et automatisations',
    status: 'operational',
    eggs: [
      {
        id: 'STG-01-WEB',
        name: 'Web',
        description: 'Sites et portfolio hébergés sur le serveur.',
        status: 'operational',
      },
      {
        id: 'STG-01-API',
        name: 'API',
        description: 'Points d’accès utilisés par les applications.',
        status: 'operational',
      },
      {
        id: 'STG-01-BOT',
        name: 'Bot',
        description: 'Robot Discord et tâches automatiques.',
        status: 'operational',
      },
    ],
  },
  {
    id: 'CDG-01',
    name: 'Serveur secondaire',
    prefix: 'CDG',
    location: 'Paris',
    role: 'Relais et sauvegardes',
    status: 'operational',
    eggs: [
      {
        id: 'CDG-01-STO',
        name: 'Stockage',
        description: 'Sauvegardes des projets et des fichiers.',
        status: 'operational',
      },
      {
        id: 'CDG-01-REL',
        name: 'Relais',
        description: 'Passerelle entre les services et les applications.',
        status: 'operational',
      },
    ],
  },
];

export const services = [
  {
    id: 'maxlware.com',
    name: 'maxlware.com',
    url: 'https://maxlware.com',
    description: 'Portfolio et site principal de Maxlware.',
    status: 'operational',
  },
];
