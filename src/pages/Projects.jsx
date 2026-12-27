import { Code, ExternalLink } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <>
      <PageMeta
        title="Projets — Maxlware XVZ"
        description="Les projets de Maxlware : Zyntra, LexiARC et maxlware.com. Bannière, année de création et description de chaque projet."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">Projets</p>
          <h1>Projets</h1>
          <p className="page-head__intro">
            Voici les projets sur lesquels je travaille, du plus récent au plus ancien. Chaque projet a son année de
            création, sa bannière et une description en cinq lignes.
          </p>
        </div>
      </header>

      <section className="projects" aria-label="Liste des projets">
        <div className="container">
          <ol className="projects__list">
            {projects.map((project, index) => (
              <li className="project" key={project.slug}>
                <div className="project__banner">
                  <SmartImage src={project.banner} alt={project.bannerAlt} label={project.name} />
                </div>
                <div className="project__body">
                  <div className="project__head">
                    <h2>{project.name}</h2>
                    <span className="pill">{project.year}</span>
                  </div>
                  <p>{project.description}</p>
                  {project.github && (
                    <a
                      className="project__github"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Voir le projet ${project.name} sur GitHub (nouvel onglet)`}
                    >
                      <Code size={16} aria-hidden="true" />
                      Voir sur GitHub
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
                <span className="project__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
