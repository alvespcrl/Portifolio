import { useState } from 'react';
import {
  FaCarSide, FaCrosshairs, FaCube, FaDesktop, FaParachuteBox, FaPlaystation, FaSeedling, FaTrophy,
} from 'react-icons/fa6';
import { Clock, Gamepad2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { beyond } from '../data/beyond';
import Reveal from './Reveal';
import ProgressBar from './ProgressBar';
import CountUp from './CountUp';

const PLATFORM_ICONS = { PC: FaDesktop, PS4: FaPlaystation, PS5: FaPlaystation };


// ícone da capa de cada jogo (pelo id em beyond.js)
const GAME_ICONS = {
  r6: FaCrosshairs,
  fortnite: FaParachuteBox,
  minecraft: FaCube,
  'rocket-league': FaCarSide,
  stardew: FaSeedling,
};

// troféus calculados pelas horas (mesma lógica dos troféus do PlayStation)
const TROPHIES = [
  { id: 'gold', min: 3000 },
  { id: 'silver', min: 1000 },
  { id: 'bronze', min: 400 },
];

// capa do jogo: imagem (se você colocar "cover"), senão um desenho com ícone
function GameCover({ game }) {
  const [failed, setFailed] = useState(false);
  const Icon = GAME_ICONS[game.id];

  return (
    <div className="rank-cover" aria-hidden="true">
      {game.cover && !failed ? (
        <img src={game.cover} alt="" loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <>
          <span className="cover-initial">{game.name.slice(0, 1)}</span>
          {Icon ? <Icon className="cover-icon" /> : null}
        </>
      )}
    </div>
  );
}

export default function GamesRanking() {
  const { language, t, l } = useLanguage();
  const [filter, setFilter] = useState('all');
  const locale = language === 'pt' ? 'pt-BR' : 'en-US';

  const sorted = [...beyond.games].sort((a, b) => b.hours - a.hours);
  const maxHours = sorted[0].hours;
  const platforms = [...new Set(sorted.flatMap((g) => g.platforms ?? []))];
  const visible = filter === 'all' ? sorted : sorted.filter((g) => g.platforms?.includes(filter));
  const totalHours = Math.floor(sorted.reduce((sum, g) => sum + g.hours, 0) / 100) * 100;

  return (
    <div className="games-wrap">
      <Reveal as="ul" className="stats game-stats">
        <li className="stat">
          <span className="stat-icon"><Clock aria-hidden="true" /></span>
          <strong className="stat-value">
            <CountUp to={totalHours} suffix="+" format={(n) => n.toLocaleString(locale)} />
          </strong>
          <span className="stat-label">{t('beyond.totalHours')}</span>
        </li>
        <li className="stat">
          <span className="stat-icon"><Gamepad2 aria-hidden="true" /></span>
          <strong className="stat-value"><CountUp to={sorted.length} /></strong>
          <span className="stat-label">{t('beyond.gamesCount')}</span>
        </li>
      </Reveal>

      {platforms.length > 1 && (
        <div className="segmented filter" role="group" aria-label={t('beyond.platform')}>
          {['all', ...platforms].map((p) => (
            <button key={p} type="button" onClick={() => setFilter(p)} aria-pressed={filter === p}>
              {p === 'all' ? t('beyond.all') : p}
            </button>
          ))}
        </div>
      )}

      <ol className="ranking">
        {visible.map((g, i) => {
          const trophy = TROPHIES.find((item) => g.hours >= item.min)?.id;
          return (
            <Reveal as="li" key={g.id} delay={i * 90}>
              <article className={`card rank-row tone-${g.tone ?? 'blue'}`}>
                <span className="rank-pos">#{i + 1}</span>
                <GameCover game={g} />
                <div className="rank-info">
                  <div className="rank-head">
                    <h4>{g.name}</h4>
                    {trophy && (
                      <span className={`trophy trophy-${trophy}`} title={t(`beyond.trophy.${trophy}`)}>
                        <FaTrophy aria-hidden="true" />
                        <span className="sr-only">{t(`beyond.trophy.${trophy}`)}</span>
                      </span>
                    )}
                  </div>
                  {g.note && <p className="period">{l(g.note)}</p>}
                  {g.platforms && (
                    <ul className="tags">
                      {g.platforms.map((p) => {
                        const Icon = PLATFORM_ICONS[p];
                        return (
                          <li key={p}>
                            {Icon && <Icon aria-hidden="true" />} {p}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                <div className="rank-hours">
                  <strong>{g.hoursLabel ?? g.hours.toLocaleString(locale)} {t('beyond.hours')}</strong>
                  <ProgressBar
                    value={Math.max(6, Math.round((g.hours / maxHours) * 100))}
                    label={`${g.name}: ${g.hoursLabel ?? g.hours} ${t('beyond.hours')}`}
                  />
                </div>
              </article>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}