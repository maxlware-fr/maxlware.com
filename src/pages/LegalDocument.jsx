import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft } from '@getpapillon/papicons';
import LegalArticle from '../components/LegalArticle.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { getLegalDocument } from '../data/legal.js';

export default function LegalDocument() {
  const { slug } = useParams();
  const document = getLegalDocument(slug);

  if (!document) {
    return <Navigate to="/legal" replace />;
  }

  return (
    <>
      <PageMeta title={`${document.title} — Maxlware XVZ`} description={document.summary} />

      <article className="doc">
        <div className="container doc__container">
          <Link className="doc__back" to="/legal">
            <ArrowLeft size={18} aria-hidden="true" />
            Tous les documents
          </Link>

          <p className="eyebrow">
            <span aria-hidden="true">Légal</span>
            Document
          </p>
          <h1>{document.title}</h1>
          <p className="doc__meta">Dernière modification : {document.updated}</p>

          <LegalArticle blocks={document.blocks} />
        </div>
      </article>
    </>
  );
}
