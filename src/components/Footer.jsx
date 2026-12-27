import { Link } from 'react-router-dom';
import { site } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          Ce projet a été développé par <Link to="/">Maxlware</Link>. Ce projet est{' '}
          <a href={site.repo} target="_blank" rel="noreferrer">
            Open Source
          </a>{' '}
          sous la{' '}
          <a href={site.licenseUrl} target="_blank" rel="noreferrer">
            licence MIT
          </a>
          .
        </p>
        <div className="site-footer__banner">
          <img
            className="site-footer__logo site-footer__logo--light"
            src="/images/footer-black.png"
            alt="Maxlware"
            width="1115"
            height="102"
            loading="lazy"
          />
          <img
            className="site-footer__logo site-footer__logo--dark"
            src="/images/footer-white.png"
            alt=""
            aria-hidden="true"
            width="1115"
            height="102"
            loading="lazy"
          />
        </div>
      </div>
    </footer>
  );
}
