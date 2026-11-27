import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { beyond } from '../data/beyond';
import Reveal from '../components/Reveal';
import GamesRanking from '../components/GamesRanking';
import PokemonTeam from '../components/PokemonTeam';
import MusicGroups from '../components/MusicGroups';
import Equalizer from '../components/Equalizer';

export default function AlemDoCodigo() {
  const { t, l } = useLanguage();
  const { theme, changeTheme } = useTheme();
  const hasMusic = beyond.music.groups.length > 0;

  return (
    <section id="alem-do-codigo" className="block beyond">
      <h2 className="block-title">{t('beyond.title')}</h2>
      <p className="lead">{l(beyond.intro)}</p>

      {beyond.games.length > 0 && (
        <>
          <h3 className="section-title">{t('beyond.games')}</h3>
          <GamesRanking />
        </>
      )}

      {hasMusic && (
        <>
          <h3 className="section-title">{t('beyond.music')} <Equalizer /></h3>
          <MusicGroups />
        </>
      )}

      {beyond.interests.length > 0 && (
        <>
          <h3 className="section-title">{t('beyond.interests')}</h3>
          <Reveal>
            <ul className="tags big-tags">
              {beyond.interests.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>
        </>
      )}

      <h3 className="section-title">{t('beyond.team')}</h3>
      {theme === 'pokemon' ? (
        <PokemonTeam />
      ) : (
        <Reveal>
          <div className="card team-hint">
            <p>{t('beyond.teamHint')}</p>
            <button type="button" className="btn" onClick={() => changeTheme('pokemon')}>
              {t('beyond.teamButton')}
            </button>
          </div>
        </Reveal>
      )}
    </section>
  );
}