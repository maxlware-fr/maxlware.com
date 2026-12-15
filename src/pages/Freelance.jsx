import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle, Info } from '@getpapillon/papicons';
import BriefForm from '../components/BriefForm.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { deliveries, importantPoints, offers, processSteps } from '../data/freelance.js';
import { projects } from '../data/projects.js';

const firstSentence = (text) => {
  const end = text.indexOf('. ');
  return end === -1 ? text : `${text.slice(0, end + 1)}`;
};

export default function Freelance() {
  return (
    <>
      <PageMeta
        title="Freelance — Maxlware XVZ"
        description="Freelance avec Maxlware : projets, méthode de conception, livraisons, prix sur devis et questionnaire pour préparer une demande par mail."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Freelance</p>
          <h1>Freelance</h1>
          <p className="page-head__intro">
            Je conçois et développe des sites web, des applications et des outils sur mesure. Voici mes projets, ma
            façon de travailler, les livraisons, les prix et un questionnaire pour préparer ton message.
          </p>
        </div>
      </header>

      <section className="section section--tight" aria-labelledby="freelance-projects-title">
        <div className="container">
          <SectionHeading
            label="Références"
            title="Mes projets"
            aside="Trois projets récents, présentés en détail sur la page Projets."
            id="freelance-projects-title"
          />
          <ul className="freelance-projects">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link className="freelance-project" to="/projects">
                  <span className="freelance-project__banner">
                    <SmartImage src={project.banner} alt={project.bannerAlt} label={project.name} />
                  </span>
                  <span className="freelance-project__body">
                    <span className="freelance-project__head">
                      <strong>{project.name}</strong>
                      <span className="pill">{project.year}</span>
                    </span>
                    <span className="freelance-project__text">{firstSentence(project.description)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="freelance-more">
            <Link className="text-link" to="/projects">
              Voir tous les projets
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="freelance-process-title">
        <div className="container">
          <SectionHeading
            label="Méthode"
            title="Comment je conçois mes produits"
            aside="Quatre étapes, de la première discussion à la mise en ligne."
            id="freelance-process-title"
          />
          <ol className="process">
            {processSteps.map((step) => (
              <li className="process__step" key={step.number}>
                <span className="process__number" aria-hidden="true">
                  {step.number}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="freelance-delivery-title">
        <div className="container">
          <SectionHeading
            label="Livraisons"
            title="Ce que tu reçois"
            aside="Chaque projet est livré complet, prêt à être utilisé et à évoluer."
            id="freelance-delivery-title"
          />
          <ul className="deliveries">
            {deliveries.map((delivery) => (
              <li className="delivery" key={delivery.title}>
                <CheckCircle size={22} aria-hidden="true" />
                <div>
                  <h3>{delivery.title}</h3>
                  <p>{delivery.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="freelance-pricing-title">
        <div className="container">
          <SectionHeading
            label="Prix"
            title="Des tarifs sur devis"
            aside="Le montant dépend du nombre de pages, des fonctionnalités, du design et du délai. Il est annoncé avant le début du travail."
            id="freelance-pricing-title"
          />
          <ul className="offers">
            {offers.map((offer) => (
              <li className="offer" key={offer.name}>
                <p className="offer__name">{offer.name}</p>
                <p className="offer__price">{offer.price}</p>
                <p className="offer__summary">{offer.summary}</p>
                <ul className="offer__items">
                  {offer.items.map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className="freelance-note">
            <Info size={16} aria-hidden="true" />
            <span>Aucun paiement n’est demandé depuis le site : tout se règle directement avec moi, par mail.</span>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="freelance-important-title">
        <div className="container">
          <SectionHeading
            label="Important"
            title="À savoir avant de commencer"
            aside="Quelques points pour que le projet se passe bien."
            id="freelance-important-title"
          />
          <ul className="important">
            {importantPoints.map((point) => (
              <li className="important__item" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section freelance-contact" aria-labelledby="freelance-contact-title">
        <div className="container">
          <SectionHeading
            label="Contact"
            title="Parlons de ton projet"
            aside="Réponds aux questions ci-dessous : le message se prépare automatiquement, puis tu peux le copier ou l’ouvrir dans ton logiciel de mail."
            id="freelance-contact-title"
          />
          <BriefForm />
        </div>
      </section>
    </>
  );
}
