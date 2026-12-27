import { Link } from 'react-router-dom';
import { ArrowRight } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';
import SmartImage from '../components/SmartImage.jsx';
import { newsArticles } from '../data/news.js';

export default function News() {
  return (
    <>
      <PageMeta
        title="News — Maxlware XVZ"
        description="Les actualités de Maxlware : projets, coulisses et nouveautés."
      />

      <header className="page-head">
        <div className="container">
          <p className="eyebrow">News</p>
          <h1>News</h1>
          <p className="page-head__intro">
            Les actualités des projets Maxlware : sorties, coulisses et nouvelles idées.
          </p>
        </div>
      </header>

      <section className="news" aria-label="Articles">
        <div className="container">
          <ol className="news-list">
            {newsArticles.map((article) => (
              <li key={article.slug}>
                <article className="news-card">
                  <Link className="news-card__cover" to={`/news/${article.slug}`} tabIndex={-1} aria-hidden="true">
                    <SmartImage
                      className="news-card__image"
                      src={article.cover}
                      alt=""
                      label={article.category}
                      loading="lazy"
                    />
                  </Link>
                  <div className="news-card__body">
                    <p className="news-card__meta">
                      <span className="pill pill--accent">{article.category}</span>
                      <span>{article.dateLabel}</span>
                      <span>{article.readingTime} de lecture</span>
                    </p>
                    <h2>
                      <Link to={`/news/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="news-card__excerpt">{article.excerpt}</p>
                    <Link className="news-card__more" to={`/news/${article.slug}`}>
                      Lire l’article <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
