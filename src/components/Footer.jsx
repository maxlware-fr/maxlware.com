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
      </div>
    </footer>
  );
}
