import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import Pokeball from './Pokeball';

function ThemeIcon({ name }) {
  if (name === 'escuro') return <Moon size={16} aria-hidden="true" />;
  if (name === 'claro') return <Sun size={16} aria-hidden="true" />;
  return <Pokeball size="16px" />;
}

export default function ThemeSwitcher() {
  const { theme, themes, changeTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="segmented" role="group" aria-label={t('theme.label')}>
      {themes.map((name) => (
        <button
          key={name}
          type="button"
          onClick={() => changeTheme(name)}
          aria-pressed={theme === name}
          title={t(`theme.${name}`)}
        >
          <ThemeIcon name={name} />
          <span className="sr-only">{t(`theme.${name}`)}</span>
        </button>
      ))}
    </div>
  );
}