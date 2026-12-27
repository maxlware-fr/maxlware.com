import { Link, Navigate, useParams } from 'react-router-dom';
import { ChevronLeft, Info } from '@getpapillon/papicons';
import PageMeta from '../components/PageMeta.jsx';
import VideoPlayer from '../components/VideoPlayer.jsx';
import { getArticle } from '../data/news.js';

function ArticleBlock({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2>{block.text}</h2>;
    case 'p':
      return <p>{block.text}</p>;
    case 'list':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'note':
      return (
        <p className="article__note">
          <Info size={18} aria-hidden="true" />
          <span>{block.text}</span>
        </p>
      );
    case 'video':
      return <VideoPlayer {...block} />;
    default:
      return null;
  }
}

export default function NewsArticle() {
  const { slug } = useParams();
  const article = getArticle(slug);

  if (!article) return <Navigate to="/news" replace />;

  return (
    <>
      <PageMeta title={`${article.title} — Maxlware XVZ`} description={article.excerpt} />

      <article className="article">
        <header className="article__head">
          <div className="container article__container">
            <Link className="article__back" to="/news">
              <ChevronLeft size={16} aria-hidden="true" /> Toutes les news
            </Link>
            <p className="eyebrow">News · {article.category}</p>
            <h1>{article.title}</h1>
            <p className="article__meta">
              <span>{article.dateLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readingTime} de lecture</span>
              <span aria-hidden="true">·</span>
              <span>Par Maxlware</span>
            </p>
            <p className="article__lead">{article.lead}</p>
          </div>
        </header>

        <div className="container article__container article__body">
          {article.blocks.map((block, index) => (
            <ArticleBlock block={block} key={`${block.type}-${index}`} />
          ))}

          <footer className="article__foot">
            <Link className="article__back" to="/news">
              <ChevronLeft size={16} aria-hidden="true" /> Retour aux news
            </Link>
          </footer>
        </div>
      </article>
    </>
  );
}
