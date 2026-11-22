import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { Briefcase, FolderKanban, GraduationCap, Hourglass, Languages, Layers, MonitorSmartphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { about } from '../data/about';
import { projects } from '../data/projects';
import { experiences } from '../data/experiences';
import { skillIcons, fallbackIcon } from '../data/skillIcons';
import { formatMonth } from '../utils/formatMonth';
import { courseProgress, yearsSince } from '../utils/courseProgress';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Typewriter from '../components/Typewriter';
import TypedText from '../components/TypedText';
import ProgressBar from '../components/ProgressBar';
import TrainerStatus from '../components/TrainerStatus';

const COURSE_ICONS = { english: Languages, computing: MonitorSmartphone };
const STAT_ICONS = { projects: FolderKanban, experiences: Briefcase, technologies: Layers, years: Hourglass };

export default function Sobre() {
  const { language, t, l } = useLanguage();
  const { theme } = useTheme();

  // números calculados a partir dos próprios dados do site (nada inventado)
  const earliestStudy = about.education.map((e) => e.start).sort()[0];
  const stats = [
    { id: 'projects', value: projects.length },
    { id: 'experiences', value: experiences.length },
    { id: 'technologies', value: new Set(about.skills.flatMap((g) => g.items)).size },
    { id: 'years', value: yearsSince(earliestStudy), suffix: '+' },
  ];

  return (
    <section id="sobre" className="about">
      <div className="hero">
        <div className="avatar-col">
          <div className="avatar-wrap">
            <img className="avatar" src={about.photo} alt={t('about.photoAlt')} width="160" height="160" />
          </div>
          {theme === 'pokemon' && <TrainerStatus />}
        </div>
        <div className="hero-text">
          <p className="eyebrow">{t('about.hello')}</p>
          <h1>{about.name}</h1>
          <h2>{l(about.headline)}</h2>
          <p className="focus">
            <span>{t('about.focusLabel')}</span>{' '}
            <Typewriter words={about.focus.map((f) => l(f))} />
          </p>
          <p className="status">{t('about.status')}</p>

          <div className="actions">
            <Link className="btn" to="/projetos">{t('about.ctaProjects')}</Link>
            <Link className="btn" to="/contato">{t('about.ctaContact')}</Link>
            <a className="btn btn-outline" href={about.links.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
            <a className="btn btn-outline" href={about.links.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>

          {theme === 'pokemon' && (
            <p className="dialog" role="status">
              <TypedText text={t('about.wild')} />
            </p>
          )}
        </div>
      </div>

      <Reveal as="ul" className="stats">
        {stats.map((s) => {
          const Icon = STAT_ICONS[s.id];
          return (
            <li key={s.id} className="stat">
              <span className="stat-icon"><Icon aria-hidden="true" /></span>
              <strong className="stat-value"><CountUp to={s.value} suffix={s.suffix} /></strong>
              <span className="stat-label">{t(`about.stats.${s.id}`)}</span>
            </li>
          );
        })}
      </Reveal>

      <div className="summary">
        {l(about.summary).map((paragraph, i) => (
          <Reveal as="p" key={i} delay={i * 120}>{paragraph}</Reveal>
        ))}
      </div>

      <h2 className="section-title">{t('about.skills')}</h2>
      <div className="skill-groups">
        {about.skills.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 120}>
            <div className={`card skill-group type-${group.id}`}>
              <h3>{l(group.group)}</h3>
              <ul className="tiles">
                {group.items.map((item) => {
                  const Icon = skillIcons[item] ?? fallbackIcon;
                  return (
                    <li key={item} className="tile">
                      <Icon aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <h2 className="section-title">{t('about.education')}</h2>
      <ul className="edu-list">
        {about.education.map((e, i) => {
          const { percent, state } = courseProgress(e.start, e.end);
          return (
            <Reveal as="li" key={e.id} delay={i * 120}>
              <article className="card edu-card">
                <span className="edu-icon"><GraduationCap aria-hidden="true" /></span>
                <div className="edu-body">
                  <div className="edu-head">
                    <h3>{e.org}</h3>
                    <span className={`badge badge-${state}`}>{t(`about.state.${state}`)}</span>
                  </div>
                  <p>{l(e.course)}</p>
                  <p className="period">
                    {formatMonth(e.start, language)} – {formatMonth(e.end, language)}
                  </p>
                  <ProgressBar value={percent} label={`${t('about.progress')}: ${e.org}`} />
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>

      <h2 className="section-title">{t('about.courses')}</h2>
      <ul className="course-list">
        {about.courses.map((c, i) => {
          const Icon = COURSE_ICONS[c.id] ?? GraduationCap;
          return (
            <Reveal as="li" key={c.id} delay={i * 120}>
              <div className="card course-card">
                <span className="edu-icon"><Icon aria-hidden="true" /></span>
                <div>
                  <h3>{l(c.name)}</h3>
                  <p className="period">{c.org}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ul>

      <h2 className="section-title">{t('about.site')}</h2>
      <Reveal>
        <div className="card site-card">
          <p>{t('about.siteText')}</p>
          <div className="marquee" aria-hidden="true">
            <ul className="marquee-track">
              {[...about.siteStack, ...about.siteStack].map((item, i) => (
                <li key={`${item}-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="sr-only">{about.siteStack.join(', ')}</p>
        </div>
      </Reveal>
    </section>
  );
}