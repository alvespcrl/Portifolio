import { useLanguage } from '../context/LanguageContext';
import { experiences } from '../data/experiences';
import { formatMonth } from '../utils/formatMonth';
import Reveal from '../components/Reveal';

export default function Experiencias() {
  const { language, t, l } = useLanguage();

  // do mais antigo ao mais recente
  const ordered = [...experiences].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <section id="experiencias" className="block">
      <h2 className="block-title">{t('experiences.title')}</h2>

      <ol className="timeline">
        {ordered.map((e, i) => (
          <Reveal as="li" key={e.id} className="timeline-item" delay={i * 120}>
            <time dateTime={e.start}>
              {formatMonth(e.start, language)} – {e.end ? formatMonth(e.end, language) : t('experiences.present')}
            </time>

            <article className="card">
              {/* "org" pode ser texto simples ou { pt, en } */}
              <h3>{typeof e.org === 'string' ? e.org : l(e.org)}</h3>                <p className="role">{l(e.role)}</p>
              <p>{l(e.description)}</p>

              <ul className="tags">
                {e.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}