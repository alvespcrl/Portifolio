import { useEffect, useRef, useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import { beyond } from '../data/beyond';
import { getArtistTracks } from '../services/musicService';
import Equalizer from './Equalizer';

export default function MusicGroups() {
  const { t, l } = useLanguage();
  const groups = beyond.music.groups;
  const [groupId, setGroupId] = useState(groups[0].id);
  const [tracks, setTracks] = useState({}); // artista -> lista de músicas
  const [playing, setPlaying] = useState(null); // id da música tocando
  const audioRef = useRef(null);
  const requested = useRef(new Set());

  const group = groups.find((g) => g.id === groupId) ?? groups[0];

  // busca as músicas dos artistas do grupo aberto (uma vez por artista)
  useEffect(() => {
    group.artists.forEach((artist) => {
      if (requested.current.has(artist)) return;
      requested.current.add(artist);
      getArtistTracks(artist)
        .then((list) => setTracks((prev) => ({ ...prev, [artist]: list })))
        .catch(() => setTracks((prev) => ({ ...prev, [artist]: [] })));
    });
  }, [group]);

  // para o som ao sair da seção
  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const stop = () => {
    audioRef.current?.pause();
    setPlaying(null);
  };

  const toggle = (track) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing === track.id) {
      stop();
      return;
    }
    audio.src = track.preview;
    audio.volume = 0.15;
    audio.play().then(() => setPlaying(track.id)).catch(() => setPlaying(null));
  };

  return (
    <div className="music-wrap">
      <div className="segmented" role="group" aria-label={t('beyond.music')}>
        {groups.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={g.id === group.id}
            onClick={() => { stop(); setGroupId(g.id); }}
          >
            {l(g.title)}
          </button>
        ))}
      </div>

      <ul className="artists" key={group.id}>
        {group.artists.map((artist, i) => {
          const list = tracks[artist];
          return (
            <li key={artist} className="card artist-card" style={{ '--i': i }}>
              <h4>{artist}</h4>
              {list === undefined && <p className="period">{t('beyond.musicLoading')}</p>}
              {list && list.length === 0 && <p className="period">{t('beyond.noPreview')}</p>}
              {list && list.length > 0 && (
                <ul className="track-list">
                  {list.map((track) => {
                    const active = playing === track.id;
                    return (
                      <li key={track.id}>
                        <button
                          type="button"
                          className={`track${active ? ' is-playing' : ''}`}
                          onClick={() => toggle(track)}
                          aria-pressed={active}
                          aria-label={`${active ? t('beyond.pause') : t('beyond.play')}: ${track.title} (${artist})`}
                        >
                          <span className="track-btn">{active ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}</span>
                          <span className="track-title">{track.title}</span>
                          {active && <Equalizer />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>

      <audio ref={audioRef} onEnded={() => setPlaying(null)} />
    </div>
  );
}