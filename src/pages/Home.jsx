import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from '@getpapillon/papicons';
import ContactBand from '../components/ContactBand.jsx';
import Experiences from '../components/Experiences.jsx';
import Hero from '../components/Hero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Skills from '../components/Skills.jsx';

export default function Home() {
  return (
    <>
      <PageMeta
        title="Accueil — Maxlware XVZ"
        description="Portfolio de Maxlware, étudiant et développeur indépendant. Projets, compétences, expériences et contact."
      />

      <aside className="home-banner" aria-label="Annonce">
        <div className="container home-banner__inner">
          <span className="home-banner__tag">
            <Sparkles size={13} aria-hidden="true" /> Nouveau
          </span>
          <p className="home-banner__text">
            <strong>Ouverture de mon nouveau portfolio !</strong>
            <span>Nouvelle version, nouveaux projets et une page News pour suivre les coulisses.</span>
          </p>
          <Link className="home-banner__link" to="/news">
            Voir les news <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </aside>

      <Hero />

      <section className="section" aria-labelledby="about-title">
        <div className="container about">
          <div className="about__aside">
            <p className="eyebrow">Profil</p>
            <h2 className="about__title" id="about-title">
              Qui suis-je ?
            </h2>
            <p className="about__tags">
              <span>Étudiant</span>
              <span>Développeur indépendant</span>
            </p>
          </div>

          <div className="about__body">
            <p className="about__lead">Je suis Maxlware, étudiant et développeur indépendant.</p>
            <p>
              Depuis plusieurs années, je passe une bonne partie de mon temps à imaginer, créer et développer des
              projets autour de l’informatique.
            </p>
            <p>
              J’aime particulièrement créer des sites web, développer des applications et expérimenter de nouvelles
              idées. Je touche à plusieurs technologies, notamment Python, JavaScript, HTML, CSS et Node.js.
            </p>
            <p>
              Je ne me limite pas à coder : j’aime aussi réfléchir au design, à l’ergonomie et aux petits détails qui
              font la différence.
            </p>
            <blockquote>J’ai toujours de nouvelles idées en tête et plusieurs projets en cours.</blockquote>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="skills-title">
        <div className="container">
          <SectionHeading
            label="Compétences"
            title="Ce que je sais faire"
            aside="Les outils que j’utilise pour construire des projets, du web au mobile."
            id="skills-title"
          />
          <Skills />
        </div>
      </section>

      <section className="section" aria-labelledby="exp-title">
        <div className="container">
          <SectionHeading
            label="Parcours"
            title="Expériences"
            aside="Des projets menés en studio ou en solo."
            id="exp-title"
          />
          <Experiences />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
