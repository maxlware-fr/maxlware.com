import { CheckCircle, Info } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import StatusMap from '../components/StatusMap.jsx';
import { locations, servers, services, statusList } from '../data/status.js';

export default function Status() {
  return (
    <>
      <PageMeta
        title="Statuts — Maxlware XVZ"
        description="État des serveurs et des services Maxlware : Strasbourg (STG), Paris (CDG), services en ligne et incidents."
      />

      <header className="page-head status-head">
        <div className="container">
          <p className="eyebrow">Statuts</p>
          <h1>Statuts</h1>
          <p className="page-head__intro">État des serveurs et des services Maxlware.</p>

          <div className="status-banner" role="status">
            <span className="status-banner__icon" aria-hidden="true">
              <CheckCircle size={26} />
            </span>
            <span className="status-banner__text">
              <strong>Tous les systèmes sont opérationnels</strong>
              <span>Les serveurs et les services répondent normalement.</span>
            </span>
            <span className="pill status-banner__tag">Données de démonstration</span>
          </div>

          <p className="status-demo">
            <Info size={15} aria-hidden="true" />
            <span>Aucune supervision automatique n’est branchée pour le moment : les états affichés sont indicatifs.</span>
          </p>
        </div>
      </header>

      <section className="status-section" aria-labelledby="status-services-title">
        <div className="container">
          <header className="status-group-head">
            <h2 id="status-services-title">Services</h2>
            <span>
              {services.length} service{services.length > 1 ? 's' : ''}
            </span>
          </header>
          <ul className="status-rows">
            {services.map((service) => (
              <li className="status-row" key={service.id}>
                <span className="status-row__info">
                  <a className="status-row__link" href={service.url} target="_blank" rel="noreferrer">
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

      <section className="status-section" aria-labelledby="status-servers-title">
        <div className="container">
          <header className="status-group-head">
            <h2 id="status-servers-title">Serveurs</h2>
            <span>
              {servers.length} serveur{servers.length > 1 ? 's' : ''}
            </span>
          </header>
          <div className="status-servers">
            {servers.map((server) => (
              <article className="status-server" key={server.id}>
                <header className="status-server__head">
                  <div className="status-server__title">
                    <span className="status-server__code">{server.id}</span>
                    <div>
                      <h3>{server.name}</h3>
                      <p>
                        {server.location} ({server.prefix}) · {server.role}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={server.status} />
                </header>
                <ul className="status-server__eggs">
                  {server.eggs.map((egg) => (
                    <li className="status-row" key={egg.id}>
                      <span className="status-row__info">
                        <strong>
                          <span className="status-row__code">{egg.id}</span> {egg.name}
                        </strong>
                        <span>{egg.description}</span>
                      </span>
                      <StatusBadge status={egg.status} />
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="status-section" aria-labelledby="status-map-title">
        <div className="container">
          <header className="status-group-head">
            <h2 id="status-map-title">Emplacements</h2>
            <span>OpenStreetMap</span>
          </header>
          <StatusMap />
          <ul className="status-sites">
            {locations.map((location) => (
              <li className="status-site" key={location.id}>
                <strong>
                  {location.city} ({location.prefix})
                </strong>
                <span>
                  {location.role} · {location.region}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="status-section" aria-labelledby="status-incidents-title">
        <div className="container">
          <header className="status-group-head">
            <h2 id="status-incidents-title">Incidents et maintenance</h2>
            <span>30 derniers jours</span>
          </header>
          <div className="status-empty">
            <CheckCircle size={18} aria-hidden="true" />
            <div>
              <strong>Aucun incident signalé</strong>
              <span>Aucun incident ni maintenance planifiée sur les 30 derniers jours.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="status-section status-legend" aria-labelledby="status-legend-title">
        <div className="container">
          <header className="status-group-head">
            <h2 id="status-legend-title">États</h2>
            <span>Légende</span>
          </header>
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
