import { FaGithub } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import { formatMonth } from '../utils/formatMonth';
import Reveal from '../components/Reveal';
import ProjectMedia from '../components/ProjectMedia';

export default function Projetos() {
  const { language, t, l } = useLanguage();

  // do mais antigo ao mais recente (cópia para não alterar o array original)
  const ordered = [...projects].sort((a, b) => a.start.localeCompare(b.start));

  return (
    <section id="projetos" className="block">
      <h2 className="block-title">{t('projects.title')}</h2>

      <ol className="timeline">
        {ordered.map((p, i) => (
          <Reveal as="li" key={p.id} className="timeline-item" delay={i * 120}>
            <time dateTime={p.start}>{formatMonth(p.start, language)}</time>

            <article className="card project-card">
              <ProjectMedia
                project={p}
                name={l(p.name)}
                alt={`${t('projects.screenshot')}: ${l(p.name)}`}
              />
              <div className="project-body">
                <h3>{l(p.name)}</h3>
                <p>{l(p.description)}</p>

                <ul className="tags">
                  {p.tech.map((name) => (
                    <li key={name}>{name}</li>
                  ))}
                </ul>

                <a className="repo-link" href={p.repo} target="_blank" rel="noopener noreferrer">
                  <FaGithub aria-hidden="true" /> {t('projects.repo')}
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}