import { Link } from 'react-router-dom';
import { ChevronRight } from '@getpapillon/papicons';

export default function LegalRow({ document, index }) {
  return (
    <li>
      <Link className="legal-row" to={`/legal/${document.slug}`}>
        <span className="legal-row__index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="legal-row__main">
          <span className="legal-row__title">{document.title}</span>
          <span className="legal-row__summary">{document.summary}</span>
        </span>
        <span className="legal-row__date">{document.updated}</span>
        <ChevronRight size={18} aria-hidden="true" />
      </Link>
    </li>
  );
}
