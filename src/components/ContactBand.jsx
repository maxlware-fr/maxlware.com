import { Copy, ExternalLink, Link as LinkIcon, Mail, TextBubble } from '@getpapillon/papicons';
import { site } from '../data/site.js';
import { copyText } from '../utils/clipboard.js';
import { useToast } from './Toast.jsx';

export default function ContactBand() {
  const showToast = useToast();

  const copyDiscord = async () => {
    const ok = await copyText(site.discord);
    showToast(
      ok ? `Pseudo Discord copié : ${site.discord}` : `Copie impossible. Le pseudo Discord est ${site.discord}.`,
      ok ? 'success' : 'error',
    );
  };

  return (
    <section className="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact__card">
          <div className="contact__intro">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">{'On échange\u00A0?'}</h2>
            <p>Un projet, une question, une idée ? Écris-moi, je réponds.</p>
          </div>

          <div className="contact__action">
            <ul className="contact__list">
              <li>
                <a className="contact__link" href={site.githubProfile} target="_blank" rel="noreferrer">
                  <span className="contact__icon" aria-hidden="true">
                    <LinkIcon size={20} />
                  </span>
                  <span className="contact__text">
                    <span className="contact__label">GitHub</span>
                    <span className="contact__value">github.com/maxlware-fr</span>
                  </span>
                  <span className="contact__hint" aria-hidden="true">
                    <ExternalLink size={16} />
                  </span>
                </a>
              </li>
              <li>
                <button className="contact__link" type="button" onClick={copyDiscord}>
                  <span className="contact__icon" aria-hidden="true">
                    <TextBubble size={20} />
                  </span>
                  <span className="contact__text">
                    <span className="contact__label">Discord</span>
                    <span className="contact__value">{site.discord}</span>
                  </span>
                  <span className="contact__hint" aria-hidden="true">
                    <Copy size={16} />
                  </span>
                </button>
              </li>
              <li>
                <a className="contact__link" href={site.emailUrl}>
                  <span className="contact__icon" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <span className="contact__text">
                    <span className="contact__label">Mail</span>
                    <span className="contact__value">{site.email}</span>
                  </span>
                  <span className="contact__hint" aria-hidden="true">
                    <ExternalLink size={16} />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
