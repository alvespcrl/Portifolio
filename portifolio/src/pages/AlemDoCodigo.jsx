import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { beyond } from '../data/beyond';
import Reveal from '../components/Reveal';
import GamesRanking from '../components/GamesRanking';
import PokemonTeam from '../components/PokemonTeam';

function Equalizer() {
  return (
    <span className="eq" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ '--i': i }} />
      ))}
    </span>
  );
}

export default function AlemDoCodigo() {
  const { t, l } = useLanguage();
  const { theme, changeTheme } = useTheme();
  const { genres, artists, playlists } = beyond.music;
  const hasMusic = genres.length + artists.length + playlists.length > 0;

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
          <Reveal>
            <div className="card music-card">
              {genres.length > 0 && (
                <div>
                  <p className="card-title">{t('beyond.genres')}</p>
                  <ul className="tags big-tags">
                    {genres.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
              {artists.length > 0 && (
                <div>
                  <p className="card-title">{t('beyond.artists')}</p>
                  <ul className="tags big-tags">
                    {artists.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
              {playlists.length > 0 && (
                <div>
                  <p className="card-title">{t('beyond.playlists')}</p>
                  <div className="playlists">
                    {playlists.map((id) => (
                      <iframe
                        key={id}
                        title={`${t('beyond.playlists')} (${id})`}
                        src={`https://open.spotify.com/embed/playlist/${id}`}
                        width="100%"
                        height="152"
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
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