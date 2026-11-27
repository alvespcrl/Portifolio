import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getPokemon } from '../services/pokeService';
import { beyond } from '../data/beyond';
import Pokeball from './Pokeball';
import TypedText from './TypedText';

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const STATS = ['hp', 'attack', 'defense', 'speed'];
const STAT_SCALE = 200; // escala visual das barras

// toca o "grito" do Pokémon (só depois de um clique, então o navegador permite)
function playCry(url) {
  if (!url) return;
  try {
    const audio = new Audio(url);
    audio.volume = 0.15;
    audio.play().catch(() => {});
  } catch { /* sem áudio */ }
}

export default function PokemonTeam() {
  const { t, l } = useLanguage();
  const [pokemon, setPokemon] = useState({});
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [teamId, setTeamId] = useState(beyond.pokemonTeams[0].id);
  const [selected, setSelected] = useState(null);
  const [shiny, setShiny] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const ids = [...new Set(beyond.pokemonTeams.flatMap((team) => team.ids))];

    Promise.allSettled(ids.map((id) => getPokemon(id))).then((results) => {
      if (cancelled) return;
      const map = {};
      results.forEach((r) => {
        if (r.status === 'fulfilled') map[r.value.id] = r.value;
      });
      setPokemon(map);
      setStatus(Object.keys(map).length > 0 ? 'ready' : 'error');
    });

    return () => { cancelled = true; };
  }, []);

  // para cada time: integrantes, poder total (soma dos status) e cobertura de tipos
  const teams = useMemo(
    () => beyond.pokemonTeams.map((team) => {
      const members = team.ids.map((id) => pokemon[id]).filter(Boolean);
      const power = members.reduce((sum, p) => sum + p.total, 0);
      const coverage = {};
      members.forEach((p) => p.types.forEach((type) => {
        coverage[type] = (coverage[type] ?? 0) + 1;
      }));
      return { ...team, members, power, coverage };
    }),
    [pokemon],
  );

  if (status === 'loading') {
    return (
      <p role="status" className="loading">
        <Pokeball size="1.4em" spin /> {t('beyond.loading')}
      </p>
    );
  }
  if (status === 'error') return <p role="alert">{t('beyond.error')}</p>;

  const team = teams.find((x) => x.id === teamId) ?? teams[0];
  const maxPower = Math.max(1, ...teams.map((x) => x.power));
  const current = team.members.find((p) => p.id === selected);
  const message = current
    ? `${capitalize(current.name)} · #${current.id} · ${current.types.map(capitalize).join(' / ')} · ${t('beyond.totalStats')} ${current.total} · ${current.height / 10} m · ${current.weight / 10} kg`
    : t('beyond.teamSelect');
  const coverage = Object.entries(team.coverage).sort((a, b) => b[1] - a[1]);

  return (
    <div className="team-wrap">
      <div className="team-toolbar">
        <div className="segmented" role="group" aria-label={t('beyond.team')}>
          {teams.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === team.id}
              onClick={() => { setTeamId(x.id); setSelected(null); }}
            >
              {l(x.title)}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn-outline" aria-pressed={shiny} onClick={() => setShiny((v) => !v)}>
          {t('beyond.shiny')}
        </button>
      </div>

      <ul className="team" key={team.id}>
        {team.members.map((p, i) => (
          <li key={p.id} style={{ '--i': i }}>
            <button
              type="button"
              className={`card team-slot${selected === p.id ? ' is-selected' : ''}`}
              onClick={() => { setSelected(p.id); playCry(p.cry); }}
              aria-pressed={selected === p.id}
            >
              <span className="slot-number">#{p.id}</span>
              <img className={`sprite sprite-${p.spriteKind}`} src={shiny ? p.spriteShiny : p.sprite} alt="" width="96" height="96" />
              <span className="slot-name">{capitalize(p.name)}</span>
              <span className="type-list">
                {p.types.map((type) => (
                  <span key={type} className={`type-badge type-${type}`}>{type}</span>
                ))}
              </span>
              <span className="stat-bars">
                {STATS.map((key) => (
                  <span key={key} className="stat-row">
                    <span className="stat-name">{t(`beyond.stats.${key}`)}</span>
                    <span className="stat-track">
                      <span
                        className="stat-fill"
                        style={{ width: `${Math.min(100, (p.stats[key] / STAT_SCALE) * 100)}%` }}
                      />
                    </span>
                  </span>
                ))}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="dialog-box" role="status">
        <TypedText key={message} text={message} />
      </p>

      <div className="team-summary">
        <div className="card">
          <p className="card-title">{t('beyond.power')}</p>
          {teams.map((x) => (
            <div key={x.id} className={`power-row${x.id === team.id ? ' is-active' : ''}`}>
              <span>{l(x.title)}</span>
              <span className="stat-track">
                <span className="stat-fill" style={{ width: `${(x.power / maxPower) * 100}%` }} />
              </span>
              <strong>{x.power}</strong>
            </div>
          ))}
        </div>

        <div className="card">
          <p className="card-title">{t('beyond.coverage')}</p>
          <ul className="coverage">
            {coverage.map(([type, count]) => (
              <li key={type}>
                <span className={`type-badge type-${type}`}>{type}</span> ×{count}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}