import { useState } from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { Check, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { about } from '../data/about';
import { validateContact } from '../utils/validateContact';
import { sendContactMessage } from '../services/emailService';

const EMPTY = { name: '', email: '', message: '', website: '' }; // website = isca para robôs

function Field({ id, label, error, as: Tag = 'input', ...props }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contato() {
  const { t } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [copied, setCopied] = useState(false);  // NOVO: estado do botão de copiar

  // NOVO: copia o e-mail para a área de transferência
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(about.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sem permissão da área de transferência: ignora */
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (values.website) {          // robôs preenchem o campo escondido
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      await sendContactMessage(values);
      setValues(EMPTY);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <section id="contato" className="block contact">
      <h2 className="block-title">{t('contact.title')}</h2>
      <p>{t('contact.intro')}</p>

      <ul className="channels" aria-label={t('contact.channels')}>
        <li>
          <a className="btn" href={`mailto:${about.links.email}`}>
            <Mail aria-hidden="true" /> {t('contact.email')}
          </a>
        </li>
        <li>
          <button type="button" className="btn btn-outline" onClick={copyEmail}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}{' '}
            {copied ? t('contact.copied') : t('contact.copy')}
          </button>
        </li>
        {about.links.whatsapp && (
          <li>
            <a className="btn" href={about.links.whatsapp} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </li>
        )}
        <li>
          <a className="btn" href={about.links.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden="true" /> LinkedIn
          </a>
        </li>
        <li>
          <a className="btn" href={about.links.github} target="_blank" rel="noopener noreferrer">
            <FaGithub aria-hidden="true" /> GitHub
          </a>
        </li>
      </ul>

      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h3>{t('contact.form')}</h3>

        <Field
          id="name"
          label={t('contact.name')}
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          error={errors.name && t(errors.name)}
        />
        <Field
          id="email"
          type="email"
          label={t('contact.email')}
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email && t(errors.email)}
        />
        <Field
          id="message"
          as="textarea"
          rows={6}
          maxLength={1000}
          label={t('contact.message')}
          value={values.message}
          onChange={handleChange}
          error={errors.message && t(errors.message)}
        />

        <div className="hp" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? t('contact.sending') : t('contact.send')}
        </button>

        <p role="status" className={`form-status ${status}`}>
          {status === 'success' && t('contact.success')}
          {status === 'error' && t('contact.error')}
        </p>
      </form>
    </section>
  );
}