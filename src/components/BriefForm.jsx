import { useMemo, useState } from 'react';
import { ArrowRight, Copy, Info, Mail } from '@getpapillon/papicons';
import { budgetRanges, projectTypes, requestTypes } from '../data/freelance.js';
import { site } from '../data/site.js';
import { copyText } from '../utils/clipboard.js';
import { useToast } from './Toast.jsx';

const emptyAnswers = {
  requestType: '',
  projectType: '',
  budget: '',
  date: '',
  name: '',
  email: '',
  description: '',
};

function formatDate(value) {
  if (!value) return 'Non précisée';
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return 'Non précisée';
  return parsed.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
}

function buildMessage(answers) {
  return [
    'Bonjour Maxlware,',
    '',
    'Je te contacte pour une demande freelance.',
    '',
    `Type de demande : ${answers.requestType}`,
    `Type de projet : ${answers.projectType}`,
    `Budget : ${answers.budget}`,
    `Date souhaitée : ${formatDate(answers.date)}`,
    `Nom : ${answers.name.trim()}`,
    `Email : ${answers.email.trim()}`,
    '',
    'Description :',
    answers.description.trim(),
    '',
    'À bientôt,',
    answers.name.trim(),
  ].join('\n');
}

export default function BriefForm() {
  const [answers, setAnswers] = useState(emptyAnswers);
  const [submitted, setSubmitted] = useState(false);
  const showToast = useToast();

  const message = useMemo(() => (submitted ? buildMessage(answers) : ''), [answers, submitted]);
  const subject = `Demande freelance — ${answers.requestType || 'Nouveau projet'}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setAnswers((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const copyMessage = async () => {
    const ok = await copyText(message);
    showToast(
      ok
        ? 'Message copié. Il ne reste plus qu’à l’envoyer par mail.'
        : 'Copie impossible. Sélectionne le texte et copie-le à la main.',
      ok ? 'success' : 'error',
    );
  };

  return (
    <div className="brief">
      <form className="brief__form" onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="brief-request">Type de demande</label>
          <select id="brief-request" name="requestType" required value={answers.requestType} onChange={handleChange}>
            <option value="" disabled>
              Choisir…
            </option>
            {requestTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="brief-project">Type de projet</label>
          <select id="brief-project" name="projectType" required value={answers.projectType} onChange={handleChange}>
            <option value="" disabled>
              Choisir…
            </option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="brief-budget">Budget</label>
          <select id="brief-budget" name="budget" required value={answers.budget} onChange={handleChange}>
            <option value="" disabled>
              Choisir…
            </option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="brief-date">Date de livraison souhaitée (facultatif)</label>
          <input id="brief-date" name="date" type="date" value={answers.date} onChange={handleChange} />
        </div>

        <div className="field">
          <label htmlFor="brief-name">Ton nom ou ton pseudo</label>
          <input
            id="brief-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={answers.name}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="brief-email">Ton adresse mail</label>
          <input
            id="brief-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="pour te répondre"
            value={answers.email}
            onChange={handleChange}
          />
        </div>

        <div className="field field--full">
          <label htmlFor="brief-description">Description du projet</label>
          <textarea
            id="brief-description"
            name="description"
            rows={5}
            required
            placeholder="Explique en quelques phrases ce que tu veux créer, pour qui, et ce qui est important pour toi."
            value={answers.description}
            onChange={handleChange}
          />
        </div>

        <p className="brief__hint">
          <Info size={16} aria-hidden="true" />
          <span>Ce formulaire n’envoie rien sur Internet. Il prépare seulement ton message.</span>
        </p>

        <button className="btn" type="submit">
          Préparer le message
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      {submitted && (
        <div className="brief__result" role="region" aria-label="Message préparé">
          <p className="eyebrow">Message prêt</p>
          <h3>Ton message est prêt</h3>
          <pre className="brief__preview" tabIndex={0}>
            {message}
          </pre>
          <div className="brief__actions">
            <button type="button" className="btn" onClick={copyMessage}>
              <Copy size={16} aria-hidden="true" />
              Copier le message
            </button>
            <a className="btn btn--ghost" href={mailto}>
              <Mail size={16} aria-hidden="true" />
              Ouvrir dans mon logiciel de mail
            </a>
          </div>
          <p className="brief__hint">
            <Info size={16} aria-hidden="true" />
            <span>Tu peux aussi envoyer le message à {site.email} depuis ta messagerie habituelle.</span>
          </p>
        </div>
      )}
    </div>
  );
}
