import { Bus, Code, Info, Star, Video } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';
import { jobTeams } from '../data/jobs.js';

const icons = { Video, Code, Star, Bus };

export default function Jobs() {
  return (
    <>
      <PageMeta
        title="Jobs — Maxlware XVZ"
        description="Travailler avec Maxlware : chaîne YouTube, Développement, Moeworth Studios et MTN. Aucune offre n’est disponible pour le moment."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Jobs</p>
          <h1>Jobs</h1>
          <p className="page-head__intro">
            Les demandes pour travailler avec Maxlware : chaîne YouTube, Développement, Moeworth Studios et MTN
            (Maxlware Transportation Network).
          </p>
        </div>
      </header>

      <section className="jobs" aria-labelledby="jobs-empty-title">
        <div className="container">
          <div className="jobs-empty">
            <span className="jobs-empty__icon" aria-hidden="true">
              <Info size={26} />
            </span>
            <div className="jobs-empty__text">
              <h2 id="jobs-empty-title">Aucune offre disponible</h2>
              <p>
                Il n’y a pas d’offre à pourvoir pour le moment. Les prochaines demandes seront publiées sur cette
                page.
              </p>
            </div>
            <span className="pill">0 offre</span>
          </div>

          <h2 className="jobs__title" id="jobs-teams-title">
            Les équipes
          </h2>
          <ul className="jobs-teams">
            {jobTeams.map((team) => {
              const Icon = icons[team.icon] ?? Info;
              return (
                <li className="job-team" key={team.id}>
                  <span className="job-team__icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <div className="job-team__body">
                    <div className="job-team__head">
                      <h3>{team.name}</h3>
                      <span className="pill">Aucune offre</span>
                    </div>
                    {team.fullName && <p className="job-team__full">{team.fullName}</p>}
                    <p className="job-team__desc">{team.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
