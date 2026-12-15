import { ChevronDown, Globe } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import StatusMap from '../components/StatusMap.jsx';
import { servers, services, statusList } from '../data/status.js';

export default function Status() {
  return (
    <>
      <PageMeta
        title="Statuts — Maxlware XVZ"
        description="État des serveurs et des services en ligne de Maxlware : carte Gravelines (GRV) et Paris (CDG), serveurs, Eggs et services."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Statuts</p>
          <h1>Statuts</h1>
          <p className="page-head__intro">
            L’état de mes serveurs et des services en ligne. Les états affichés sont des données de synthèse, en
            attendant la mise en place du monitoring.
          </p>
          <p className="status-summary">
            <StatusBadge status="operational" />
            <span>Tous les services sont opérationnels.</span>
          </p>
        </div>
      </header>

      <section className="section section--tight" aria-labelledby="status-map-title">
        <div className="container">
          <SectionHeading
            label="Réseau"
            title="Emplacements"
            aside="Deux points de présence : Gravelines, avec le préfixe GRV, et Paris, avec le préfixe CDG."
            id="status-map-title"
          />
          <StatusMap />
          <p className="status-map__caption">
            Carte OpenStreetMap : Gravelines (GRV) et Paris (CDG). Clique sur un point pour voir le détail.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="status-servers-title">
        <div className="container">
          <SectionHeading
            label="Serveurs"
            title="Mes serveurs"
            aside="Ouvre un serveur pour voir ses Eggs, les sous-parties qu’il héberge."
            id="status-servers-title"
          />
          <div className="servers">
            {servers.map((server) => (
              <details className="server" name="servers" key={server.id}>
                <summary className="server__summary">
                  <span className="server__id">{server.id}</span>
                  <span className="server__info">
                    <span className="server__name">{server.name}</span>
                    <span className="server__meta">
                      {server.location} ({server.prefix}) · {server.role} · {server.eggs.length} Eggs
                    </span>
                  </span>
                  <StatusBadge status={server.status} />
                  <ChevronDown className="server__chevron" size={18} aria-hidden="true" />
                </summary>
                <ul className="server__eggs">
                  {server.eggs.map((egg) => (
                    <li className="egg" key={egg.id}>
                      <span className="egg__id">{egg.id}</span>
                      <span className="egg__info">
                        <strong>{egg.name}</strong>
                        <span>{egg.description}</span>
                      </span>
                      <StatusBadge status={egg.status} />
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="status-services-title">
        <div className="container">
          <SectionHeading
            label="Services"
            title="Services en ligne"
            aside="Les services accessibles depuis Internet."
            id="status-services-title"
          />
          <ul className="service-list">
            {services.map((service) => (
              <li className="service" key={service.id}>
                <span className="service__icon" aria-hidden="true">
                  <Globe size={20} />
                </span>
                <span className="service__info">
                  <a href={service.url} target="_blank" rel="noreferrer">
                    {service.name}
                  </a>
                  <span>{service.description}</span>
                </span>
                <StatusBadge status={service.status} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section status-legend" aria-labelledby="status-legend-title">
        <div className="container">
          <SectionHeading
            label="Légende"
            title="Les états"
            aside="Chaque état est affiché en toutes lettres. Aucun historique horaire n’est affiché pour le moment."
            id="status-legend-title"
          />
          <ul className="status-legend__list">
            {statusList.map((status) => (
              <li className="status-legend__item" key={status.id}>
                <StatusBadge status={status.id} />
                <p>{status.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
