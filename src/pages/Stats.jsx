import { Download, Info } from '@getpapillon/papicons';
import BarChart from '../components/BarChart.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { useToast } from '../components/Toast.jsx';
import {
  buildStatsCsv,
  buildStatsJson,
  clicksByElement,
  devices,
  monthlyVisits,
  statsNotice,
  statsSummary,
  topPages,
} from '../data/stats.js';
import { downloadTextFile } from '../utils/download.js';
import { formatNumber } from '../utils/format.js';

const sum = (items) => items.reduce((total, item) => total + item.value, 0);

export default function Stats() {
  const showToast = useToast();
  const totalVisits = sum(monthlyVisits);
  const totalViews = sum(topPages);
  const totalClicks = sum(clicksByElement);

  const exportCsv = () => {
    downloadTextFile('maxlware-statistiques-exemple.csv', buildStatsCsv(), 'text/csv;charset=utf-8');
    showToast('Statistiques téléchargées en CSV.');
  };

  const exportJson = () => {
    downloadTextFile(
      'maxlware-statistiques-exemple.json',
      JSON.stringify(buildStatsJson(), null, 2),
      'application/json;charset=utf-8',
    );
    showToast('Statistiques téléchargées en JSON.');
  };

  return (
    <>
      <PageMeta
        title="Statistiques — Maxlware XVZ"
        description="Statistiques indicatives de Maxlware XVZ : visites par mois, pages les plus visitées, clics et appareils, avec export CSV et JSON. Données fictives."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Statistiques</p>
          <h1>Statistiques</h1>
          <p className="page-head__intro">
            Un aperçu des visites, des pages les plus consultées et des clics sur le site, présenté sous forme de
            graphiques en bâton. Les données sont exportables en CSV ou en JSON.
          </p>
        </div>
      </header>

      <section className="section section--tight stats" aria-label="Statistiques indicatives">
        <div className="container">
          <div className="stats-notice" role="note">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>Données indicatives</strong>
              <p>{statsNotice}</p>
            </div>
          </div>

          <div className="stats-export">
            <div>
              <p className="eyebrow">Exporter</p>
              <p className="stats-export__text">Télécharge les données affichées sur cette page, avec leur avertissement.</p>
            </div>
            <div className="stats-export__actions">
              <button type="button" className="btn btn--ghost" onClick={exportCsv}>
                <Download size={16} aria-hidden="true" />
                Télécharger en CSV
              </button>
              <button type="button" className="btn btn--ghost" onClick={exportJson}>
                <Download size={16} aria-hidden="true" />
                Télécharger en JSON
              </button>
            </div>
          </div>

          <dl className="stats-cards">
            {statsSummary.map((stat) => (
              <div className="stat-tile" key={stat.id}>
                <dt>{stat.label}</dt>
                <dd>
                  <span className="stat-tile__value">{formatNumber(stat.value)}</span>
                  <span className="stat-tile__hint">{stat.hint}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="stats-grid">
            <article className="stat-card stat-card--wide" aria-labelledby="stats-visits-title">
              <header className="stat-card__head">
                <div>
                  <p className="eyebrow">Fréquentation</p>
                  <h2 className="stat-card__title" id="stats-visits-title">
                    Visites par mois
                  </h2>
                </div>
                <p className="stat-card__meta">{formatNumber(totalVisits)} visites en 2026</p>
              </header>
              <BarChart data={monthlyVisits} label="Visites par mois en 2026, données indicatives" unit="visites" />
            </article>

            <article className="stat-card" aria-labelledby="stats-pages-title">
              <header className="stat-card__head">
                <div>
                  <p className="eyebrow">Contenu</p>
                  <h2 className="stat-card__title" id="stats-pages-title">
                    Pages les plus visitées
                  </h2>
                </div>
                <p className="stat-card__meta">{formatNumber(totalViews)} pages vues</p>
              </header>
              <BarChart
                data={topPages}
                label="Pages les plus visitées, données indicatives"
                unit="pages vues"
                orientation="horizontal"
              />
            </article>

            <article className="stat-card" aria-labelledby="stats-clicks-title">
              <header className="stat-card__head">
                <div>
                  <p className="eyebrow">Interactions</p>
                  <h2 className="stat-card__title" id="stats-clicks-title">
                    Clics par élément
                  </h2>
                </div>
                <p className="stat-card__meta">{formatNumber(totalClicks)} clics</p>
              </header>
              <BarChart
                data={clicksByElement}
                label="Clics par élément, données indicatives"
                unit="clics"
                orientation="horizontal"
              />
            </article>

            <article className="stat-card" aria-labelledby="stats-devices-title">
              <header className="stat-card__head">
                <div>
                  <p className="eyebrow">Appareils</p>
                  <h2 className="stat-card__title" id="stats-devices-title">
                    Visites par appareil
                  </h2>
                </div>
                <p className="stat-card__meta">{formatNumber(totalVisits)} visites</p>
              </header>
              <BarChart
                data={devices}
                label="Visites par appareil, données indicatives"
                unit="visites"
                orientation="horizontal"
              />
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
