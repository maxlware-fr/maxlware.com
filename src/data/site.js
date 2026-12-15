export const site = {
  project: 'Maxlware XVZ',
  version: '1.0.0',
  build: 'AA7',
  channel: 'production',
  channels: [
    {
      id: 'production',
      label: 'Production',
      description: 'Version publique et stable, servie sur le domaine principal.',
    },
    {
      id: 'test',
      label: 'Test',
      description: 'Version de travail, utilisée pour vérifier une modification avant publication.',
    },
    {
      id: 'beta',
      label: 'Bêta',
      description: 'Version presque prête, ouverte à quelques testeurs avant la publication.',
    },
  ],
  url: 'https://maxlware.com',
  email: 'contact@maxlware.com',
  emailUrl: 'mailto:contact@maxlware.com',
  githubProfile: 'https://github.com/maxlware-fr',
  repo: 'https://github.com/maxlware-fr/maxlware.com',
  licenseUrl: 'https://github.com/maxlware-fr/maxlware.com/blob/main/LICENSE',
  discord: 'maxlware.com',
};

export const getChannel = (id) => site.channels.find((channel) => channel.id === id) ?? site.channels[0];
