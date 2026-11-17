import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import { about } from '../data/about.js';
import { formatMonth } from '../utils/formatMonth';

export default function Sobre() {
  const { language, t, l } = useLanguage();

  return (
    <section className="about">
      <div className="hero">
        <img
          className="avatar"
          src={about.photo}
          alt={t('about.photoAlt')}
          width="160"
          height="160"
        />
        <div>
          <h1>{about.name}</h1>
          <h2>{l(about.headline)}</h2>
          <p className="status">{t('about.status')}</p>
          <div className="actions">
            <a className="btn" href={about.links.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a className="btn" href={about.links.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </div>

      {l(about.summary).map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}

      <h2>{t('about.skills')}</h2>
      <div className="skills">
        {about.skills.map((group) => (
          <div key={group.id} className="card">
            <h3>{l(group.group)}</h3>
            <ul className="tags">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2>{t('about.education')}</h2>
      <ul className="education">
        {about.education.map((e) => (
          <li key={e.id} className="card">
            <h3>{e.org}</h3>
            <p>{l(e.course)}</p>
            <p className="period">
              {formatMonth(e.start, language)} – {formatMonth(e.end, language)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}