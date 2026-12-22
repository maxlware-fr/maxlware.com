import { Link } from 'react-router-dom';
import { ArrowRight, Home } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';

export default function NotFound() {
  return (
    <>
      <PageMeta title="Erreur 404 — Maxlware XVZ" description="La page demandée n’existe pas ou a été déplacée." />

      <section className="not-found" aria-labelledby="not-found-title">
        <div className="container not-found__inner">
          <h1 className="not-found__title" id="not-found-title">
            <span className="not-found__code">Erreur 404...</span>
            <span className="not-found__subtitle">Où étais-tu passé ?!</span>
          </h1>
          <p className="not-found__text">
            Cette page n’existe pas ou a été déplacée. Vérifie l’adresse ou reviens à l’accueil.
          </p>
          <div className="not-found__actions">
            <Link className="btn" to="/">
              <Home size={16} aria-hidden="true" />
              Retour à l’accueil
            </Link>
            <Link className="btn btn--ghost" to="/projects">
              Voir les projets
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
