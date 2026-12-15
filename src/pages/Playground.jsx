import { Link } from 'react-router-dom';
import { ArrowRight, Play } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';

export default function Playground() {
  return (
    <>
      <PageMeta
        title="Playground — Maxlware XVZ"
        description="Le Playground de Maxlware : des petits projets et des expériences. Pas encore disponible."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Playground</p>
          <h1>Playground</h1>
          <p className="page-head__intro">
            Un espace pour présenter des petits projets, des idées et des expériences faits à côté des projets
            principaux.
          </p>
        </div>
      </header>

      <section className="section section--tight playground" aria-labelledby="playground-soon-title">
        <div className="container">
          <div className="playground-soon">
            <span className="playground-soon__icon" aria-hidden="true">
              <Play size={26} />
            </span>
            <p className="eyebrow">Bientôt</p>
            <h2 id="playground-soon-title">Pas encore disponible</h2>
            <p>
              Le Playground n’est pas encore disponible. Les petits projets arriveront ici plus tard. En attendant, tu
              peux découvrir mes projets principaux.
            </p>
            <div className="playground-soon__actions">
              <Link className="btn" to="/projects">
                Voir les projets
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
