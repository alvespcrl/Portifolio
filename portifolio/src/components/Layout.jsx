import { Outlet } from 'react-router-dom';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { about } from '../data/about';
import ScrollToTop from './ScrollToTop';
import ScrollProgress from './ScrollProgress';
import CardSpotlight from './CardSpotlight';
import ThemeSwitcher from './ThemeSwitcher';
import { useScrollSpy } from '../hooks/useScrollSpy';
import PokemonScene from './PokemonScene';

const SECTIONS = [
  { id: 'sobre', label: 'nav.about' },
  { id: 'projetos', label: 'nav.projects' },
  { id: 'experiencias', label: 'nav.experiences' },
  { id: 'alem-do-codigo', label: 'nav.beyond' },
  { id: 'contato', label: 'nav.contact' },
];
const SECTION_IDS = SECTIONS.map((section) => section.id);

const monogram = about.name.split(' ').map((word) => word[0]).join('');

export default function Layout() {
  const { theme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();
  const active = useScrollSpy(SECTION_IDS);

  const goTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="layout">
      <ScrollToTop />
      <ScrollProgress />
      <CardSpotlight />
      {theme === 'pokemon' && <PokemonScene />}
      <a className="skip-link" href="#conteudo">{t('a11y.skip')}</a>

      <header className="header">
        <div className="header-inner">
          <a href="#sobre" className="brand" aria-label={about.name}>{monogram}</a>

          <nav className="nav" aria-label="Principal">
            {SECTIONS.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={active === section.id ? 'active' : undefined}
                aria-current={active === section.id ? 'location' : undefined}
              >
                {t(section.label)}
              </a>
            ))}
          </nav>

          <div className="controls">
            <ThemeSwitcher />
            <div className="segmented" role="group" aria-label={t('a11y.language')}>
              <button type="button" onClick={() => changeLanguage('pt')} aria-pressed={language === 'pt'}>PT-BR</button>
              <button type="button" onClick={() => changeLanguage('en')} aria-pressed={language === 'en'}>EN</button>
            </div>
          </div>
        </div>
      </header>

      <main id="conteudo" className="content" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>© 2026 {about.name}</p>
          <div className="footer-links">
            <a href={about.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href={about.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <button type="button" className="link-btn" onClick={goTop}>
              <ArrowUp size={16} aria-hidden="true" /> {t('footer.top')}
            </button>
          </div>
        </div>
        {theme === 'pokemon' && <p className="credit">{t('beyond.credit')}</p>}
      </footer>
    </div>
  );
}