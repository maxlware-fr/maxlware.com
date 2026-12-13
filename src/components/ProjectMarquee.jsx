import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from '@getpapillon/papicons';
import SmartImage from './SmartImage.jsx';

export default function ProjectMarquee({ projects }) {
  const [paused, setPaused] = useState(false);

  return (
    <aside className={`marquee${paused ? ' is-paused' : ''}`} aria-label="Aperçu des projets">
      <button
        type="button"
        className="marquee__toggle"
        aria-pressed={paused}
        aria-label={paused ? 'Reprendre le défilement des projets' : 'Mettre en pause le défilement des projets'}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>

      <div className="marquee__viewport">
        <div className="marquee__track">
          {[0, 1].map((group) => (
            <div
              className="marquee__group"
              key={group}
              inert={group === 1 || undefined}
              aria-hidden={group === 1 ? 'true' : undefined}
            >
              {projects.map((project) => (
                <Link
                  className="marquee__card"
                  to="/projects"
                  key={`${group}-${project.slug}`}
                  tabIndex={group === 1 ? -1 : undefined}
                  aria-label={`${project.name}, ${project.year}`}
                >
                  <SmartImage
                    className="marquee__image"
                    src={project.banner}
                    alt=""
                    label={project.name}
                    compact
                  />
                  <span className="marquee__meta" aria-hidden="true">
                    <span className="marquee__name">{project.name}</span>
                    <span className="marquee__year">{project.year}</span>
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
