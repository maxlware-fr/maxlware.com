import LegalRow from '../components/LegalRow.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { legalDocuments } from '../data/legal.js';

export default function Legal() {
  return (
    <>
      <PageMeta
        title="Informations légales — Maxlware XVZ"
        description="Mentions légales, version du site, licence MIT, conditions d’utilisation, politique de confidentialité, utilisation de l’IA et algorigramme de Maxlware XVZ."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Légal</p>
          <h1>Informations légales</h1>
          <p className="page-head__intro">
            Les documents qui encadrent le site : mentions légales, version, licences, conditions, confidentialité,
            intelligence artificielle et algorigramme. Chaque document indique sa date de dernière modification.
          </p>
        </div>
      </header>

      <section className="legal-list" aria-label="Documents légaux">
        <div className="container">
          <ol className="legal-list__items">
            {legalDocuments.map((document, index) => (
              <LegalRow key={document.slug} document={document} index={index} />
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
