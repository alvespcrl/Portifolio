import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

export default function Layout() {
  const { theme, themes, changeTheme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();

  return (
    <div className="layout">
      <header className="header">
        <nav className="nav" aria-label="Principal">
          <NavLink to="/" end>{t('nav.about')}</NavLink>
          <NavLink to="/projetos">{t('nav.projects')}</NavLink>
          <NavLink to="/experiencias">{t('nav.experiences')}</NavLink>
          <NavLink to="/contato">{t('nav.contact')}</NavLink>
        </nav>

        <div className="controls">
          <select
            value={theme}
            onChange={(e) => changeTheme(e.target.value)}
            aria-label={t('theme.label')}
          >
            {themes.map((name) => (
              <option key={name} value={name}>{t(`theme.${name}`)}</option>
            ))}
          </select>

          <button type="button" onClick={() => changeLanguage('pt')} aria-pressed={language === 'pt'}>
            PT-BR
          </button>
          <button type="button" onClick={() => changeLanguage('en')} aria-pressed={language === 'en'}>
            EN
          </button>
        </div>
      </header>

      <main className="content">
        <Outlet />
      </main>

      <footer className="footer">
        <p>© 2026 Gustavo Alves</p>
      </footer>
    </div>
  );
}