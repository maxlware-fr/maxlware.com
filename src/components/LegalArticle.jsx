import { Info } from '@getpapillon/papicons';
import { libraries } from '../data/legal.js';
import { getChannel, site } from '../data/site.js';
import SmartImage from './SmartImage.jsx';

const activeChannel = getChannel(site.channel);

export default function LegalArticle({ blocks }) {
  return (
    <div className="doc__content">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        switch (block.type) {
          case 'h2':
            return <h2 key={key}>{block.text}</h2>;
          case 'p':
            return <p key={key}>{block.text}</p>;
          case 'note':
            return (
              <p className="doc__note" key={key}>
                <Info size={18} aria-hidden="true" />
                <span>{block.text}</span>
              </p>
            );
          case 'list': {
            const Tag = block.ordered ? 'ol' : 'ul';
            return (
              <Tag key={key} className={block.ordered ? 'doc__list doc__list--ordered' : 'doc__list'}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Tag>
            );
          }
          case 'version':
            return (
              <dl className="version-grid" key={key}>
                <div>
                  <dt>Projet</dt>
                  <dd>{site.project}</dd>
                </div>
                <div>
                  <dt>Version</dt>
                  <dd>{site.version}</dd>
                </div>
                <div>
                  <dt>Build</dt>
                  <dd>{site.build}</dd>
                </div>
                <div>
                  <dt>Canal actif</dt>
                  <dd>
                    <span className="pill pill--accent">{activeChannel.label}</span>
                  </dd>
                </div>
              </dl>
            );
          case 'channels':
            return (
              <ul className="channels" key={key}>
                {site.channels.map((channel) => (
                  <li className={`channel${channel.id === site.channel ? ' is-active' : ''}`} key={channel.id}>
                    <span className="channel__label">{channel.label}</span>
                    <span className="channel__desc">{channel.description}</span>
                    {channel.id === site.channel && <span className="pill pill--accent">Actif</span>}
                  </li>
                ))}
              </ul>
            );
          case 'libraries':
            return (
              <div className="table-wrap" key={key}>
                <table className="lib-table">
                  <caption className="visually-hidden">Librairies et ressources utilisées par le site</caption>
                  <thead>
                    <tr>
                      <th scope="col">Nom</th>
                      <th scope="col">Version</th>
                      <th scope="col">Licence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {libraries.map((library) => (
                      <tr key={library.name}>
                        <td>
                          <a href={library.url} target="_blank" rel="noreferrer">
                            {library.name}
                          </a>
                        </td>
                        <td>{library.version}</td>
                        <td>{library.license}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case 'algorigramme':
            return (
              <figure className="algo" key={key}>
                <SmartImage
                  src="/images/algorigramme.png"
                  alt="Schéma des pages du site : accueil, projets, freelance, statuts, statistiques, playground, jobs, légal et page 404"
                  label="Algorigramme du site"
                  loading="eager"
                />
                <figcaption>Algorigramme des pages du site et des chemins de navigation.</figcaption>
              </figure>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
