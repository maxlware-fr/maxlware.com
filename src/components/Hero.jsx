import { useEffect, useRef, useState } from 'react';
import { Info } from '@getpapillon/papicons';
import { projects } from '../data/projects.js';
import ProjectMarquee from './ProjectMarquee.jsx';
import SmartImage from './SmartImage.jsx';

const companies = [
  { name: 'MoeWorth Studios', src: '/images/moeworth.png' },
  { name: 'ÉcoleDirecte Plus', src: '/images/ecoledirecte-plus.png' },
  { name: 'EletrixCloud', src: '/images/eletrixcloud.png' },
];

export default function Hero() {
  const [videoOk, setVideoOk] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [secretActive, setSecretActive] = useState(() => document.documentElement.dataset.secret === 'new-order');
  const videoRef = useRef(null);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(query.matches);
    const onChange = (event) => setReduceMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onSecret = (event) => setSecretActive(Boolean(event.detail?.active));
    window.addEventListener('maxlware:secret', onSecret);
    return () => window.removeEventListener('maxlware:secret', onSecret);
  }, []);

  const showVideo = videoOk && !reduceMotion;

  useEffect(() => {
    if (showVideo && videoRef.current && videoRef.current.readyState >= 3) {
      setVideoReady(true);
    }
  }, [showVideo]);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__stage">
        <div className="hero__fallback" aria-hidden="true">
          {!videoOk && <span>hero.mp4</span>}
        </div>

        {showVideo && (
          <video
            ref={videoRef}
            className={`hero__video${videoReady ? ' is-ready' : ''}`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoOk(false)}
          >
            <source src="/video/hero.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
          </video>
        )}

        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__content">
          <h1 className={`hero__title${secretActive ? ' is-secret' : ''}`} id="hero-title">
            <span className="visually-hidden">Maxlware — </span>
            <span
              className="hero__titleWrap"
              tabIndex={secretActive ? undefined : 0}
              aria-describedby={secretActive ? undefined : 'hej-note'}
            >
              <span className="hero__titleText">{secretActive ? 'New Order' : 'Hej!'}</span>
              <span className="hero__mark" aria-hidden="true" />
              {!secretActive && (
                <span className="hero__note" id="hej-note">
                  <span className="hero__noteText">
                    <Info size={14} aria-hidden="true" />
                    <span>Hej = Bonjour en suédois</span>
                  </span>
                  <a
                    href="https://www.ikea.com/fr/fr/this-is-ikea/about-us/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    En savoir plus
                  </a>
                </span>
              )}
            </span>
          </h1>

          <div className="hero__plaque" role="group" aria-label="Entreprises où je travaille">
            {companies.map((company) => (
              <SmartImage
                key={company.src}
                src={company.src}
                alt={company.name}
                label={company.name}
                className="hero__logo"
                compact
              />
            ))}
          </div>
        </div>

        <ProjectMarquee projects={projects} />
      </div>
    </section>
  );
}
