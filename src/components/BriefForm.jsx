import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Copy, Info, Mail } from '@getpapillon/papicons';
import { briefQuestions } from '../data/freelance.js';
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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function validateAnswer(question, value) {
  const text = typeof value === 'string' ? value.trim() : '';

  if (question.type === 'choice') {
    return text ? '' : 'Choisis une réponse pour continuer.';
  }

  if (question.optional) {
    if (question.type === 'email' && text && !EMAIL_PATTERN.test(text)) {
      return 'Entre une adresse mail valide.';
    }
    return '';
  }

  if (question.type === 'email') {
    if (!text) return 'Entre ton adresse mail pour continuer.';
    return EMAIL_PATTERN.test(text) ? '' : 'Entre une adresse mail valide.';
  }

  if (!text) return 'Réponds à la question pour continuer.';
  return '';
}

export default function BriefForm() {
  const [answers, setAnswers] = useState(emptyAnswers);
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const headingRef = useRef(null);
  const lastFocusKey = useRef(`${step}-${submitted}`);
  const showToast = useToast();

  const total = briefQuestions.length;
  const question = briefQuestions[step];
  const answer = answers[question.id];
  const isLast = step === total - 1;
  const progress = Math.round(((step + 1) / total) * 100);

  const message = useMemo(() => (submitted ? buildMessage(answers) : ''), [answers, submitted]);
  const subject = `Demande freelance — ${answers.requestType || 'Nouveau projet'}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const focusKey = `${step}-${submitted}`;

  useEffect(() => {
    if (lastFocusKey.current === focusKey) return;
    lastFocusKey.current = focusKey;
    headingRef.current?.focus();
  }, [focusKey]);

  const updateAnswer = (value) => {
    setAnswers((current) => ({ ...current, [question.id]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateAnswer(question, answer);
    if (validation) {
      setError(validation);
      return;
    }
    setError('');
    if (isLast) {
      setSubmitted(true);
    } else {
      setStep((current) => current + 1);
    }
  };

  const handleBack = () => {
    setError('');
    setStep((current) => Math.max(0, current - 1));
  };

  const editAnswers = () => {
    setSubmitted(false);
    setStep(total - 1);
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
      {submitted ? (
        <div className="brief__result" role="region" aria-label="Message préparé">
          <p className="eyebrow">Message prêt</p>
          <h3 tabIndex={-1} ref={headingRef}>
            Ton message est prêt
          </h3>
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
            <button type="button" className="btn btn--ghost" onClick={editAnswers}>
              <ArrowLeft size={16} aria-hidden="true" />
              Modifier mes réponses
            </button>
          </div>
          <p className="brief__hint">
            <Info size={16} aria-hidden="true" />
            <span>Tu peux aussi envoyer le message à {site.email} depuis ta messagerie habituelle.</span>
          </p>
        </div>
      ) : (
        <form className="brief__form brief__form--wizard" onSubmit={handleSubmit} noValidate>
          <div className="brief-progress">
            <div className="brief-progress__meta">
              <span>
                Question {step + 1} sur {total}
              </span>
              <span>{progress} %</span>
            </div>
            <div
              className="brief-progress__track"
              role="progressbar"
              aria-label="Progression du questionnaire"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={step + 1}
            >
              <span className="brief-progress__bar" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="brief-step">
            <h3 className="brief-step__question" id="brief-question" tabIndex={-1} ref={headingRef}>
              {question.question}
            </h3>
            {question.hint && <p className="brief-step__hint">{question.hint}</p>}

            {question.type === 'choice' && (
              <div className="brief-options" role="radiogroup" aria-labelledby="brief-question">
                {question.options.map((option) => (
                  <label className="brief-option" key={option}>
                    <input
                      type="radio"
                      name={question.id}
                      value={option}
                      checked={answer === option}
                      onChange={() => updateAnswer(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            )}

            {question.type === 'date' && (
              <input
                id={`brief-${question.id}`}
                className="brief-step__input"
                type="date"
                name={question.id}
                aria-labelledby="brief-question"
                value={answer}
                onChange={(event) => updateAnswer(event.target.value)}
              />
            )}

            {(question.type === 'text' || question.type === 'email') && (
              <input
                id={`brief-${question.id}`}
                className="brief-step__input"
                type={question.type}
                name={question.id}
                aria-labelledby="brief-question"
                autoComplete={question.autoComplete}
                placeholder={question.placeholder}
                value={answer}
                onChange={(event) => updateAnswer(event.target.value)}
              />
            )}

            {question.type === 'textarea' && (
              <textarea
                id={`brief-${question.id}`}
                className="brief-step__textarea"
                name={question.id}
                rows={5}
                aria-labelledby="brief-question"
                placeholder={question.placeholder}
                value={answer}
                onChange={(event) => updateAnswer(event.target.value)}
              />
            )}

            {error && (
              <p className="brief-step__error" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="brief-wizard__actions">
            {step > 0 ? (
              <button type="button" className="btn btn--ghost" onClick={handleBack}>
                <ArrowLeft size={16} aria-hidden="true" />
                Retour
              </button>
            ) : (
              <span aria-hidden="true" />
            )}
            <button className="btn" type="submit">
              {isLast ? 'Voir mon message' : 'Continuer'}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          <p className="brief__hint">
            <Info size={16} aria-hidden="true" />
            <span>Ce questionnaire reste dans ton navigateur. Rien n’est envoyé sur Internet.</span>
          </p>
        </form>
      )}
    </div>
  );
}
