import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { formatMonth } from '../utils/formatMonth';

export default function Projetos() {
  const { language, t, l } = useLanguage();

  // do mais antigo ao mais recente (cópia para não alterar o array original)
  const ordered = [...projects].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <section>
      <h1>{t('projects.title')}</h1>

      <ol className="timeline">
        {ordered.map((p) => (
          <li key={p.id} className="timeline-item">
            <time dateTime={p.start}>{formatMonth(p.start, language)}</time>

            <article className="card">
              {p.image && (
                <img
                  src={p.image}
                  alt={`${t('projects.screenshot')}: ${l(p.name)}`}
                  loading="lazy"
                />
              )}
              <h2>{l(p.name)}</h2>
              <p>{l(p.description)}</p>

              <ul className="tags">
                {p.tech.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>

              <a href={p.repo} target="_blank" rel="noopener noreferrer">
                {t('projects.repo')}
              </a>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}