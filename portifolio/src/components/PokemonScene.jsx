// formas em pixel art (cada letra do caminho SVG é um bloco de 1 pixel)
const MOON = 'M6 0h4v1h-4zM4 1h8v1h-8zM2 2h12v1h-12zM2 3h12v1h-12zM1 4h14v1h-14zM1 5h14v1h-14zM0 6h16v1h-16zM0 7h16v1h-16zM0 8h16v1h-16zM0 9h16v1h-16zM1 10h14v1h-14zM1 11h14v1h-14zM2 12h12v1h-12zM2 13h12v1h-12zM4 14h8v1h-8zM6 15h4v1h-4z';
const CRATERS = 'M4 4h3v2h-3z M9 9h4v3h-4z M5 10h2v2h-2z M10 4h2v2h-2z';
const CLOUD = 'M8 0h6v1h-6zM5 1h14v1h-14zM2 2h21v1h-21zM0 3h24v1h-24zM0 4h24v1h-24zM2 5h20v1h-20zM6 6h12v1h-12z';
const TREES_BACK = 'M6 6h1v1h-1zM5 7h3v1h-3zM4 8h5v1h-5zM5 9h3v1h-3zM4 10h5v1h-5zM3 11h7v1h-7zM4 12h5v1h-5zM3 13h7v1h-7zM2 14h9v1h-9zM1 15h11v1h-11zM0 16h13v1h-13zM5 17h3v3h-3zM26 4h1v1h-1zM25 5h3v1h-3zM24 6h5v1h-5zM25 7h3v1h-3zM24 8h5v1h-5zM23 9h7v1h-7zM24 10h5v1h-5zM23 11h7v1h-7zM22 12h9v1h-9zM21 13h11v1h-11zM20 14h13v1h-13zM25 15h3v3h-3zM46 7h1v1h-1zM45 8h3v1h-3zM44 9h5v1h-5zM45 10h3v1h-3zM44 11h5v1h-5zM43 12h7v1h-7zM44 13h5v1h-5zM43 14h7v1h-7zM42 15h9v1h-9zM41 16h11v1h-11zM40 17h13v1h-13zM45 18h3v3h-3z';
const TREES_FRONT = 'M16 0h1v1h-1zM15 1h3v1h-3zM14 2h5v1h-5zM15 3h3v1h-3zM14 4h5v1h-5zM13 5h7v1h-7zM14 6h5v1h-5zM13 7h7v1h-7zM12 8h9v1h-9zM11 9h11v1h-11zM10 10h13v1h-13zM15 11h3v3h-3zM37 2h1v1h-1zM36 3h3v1h-3zM35 4h5v1h-5zM36 5h3v1h-3zM35 6h5v1h-5zM34 7h7v1h-7zM35 8h5v1h-5zM34 9h7v1h-7zM33 10h9v1h-9zM32 11h11v1h-11zM31 12h13v1h-13zM36 13h3v3h-3z';

// nuvens: altura (%), tamanho, duração e atraso da animação
const CLOUDS = [
  { top: 8, size: 168, dur: 140, delay: -20 },
  { top: 22, size: 120, dur: 190, delay: -90 },
  { top: 36, size: 210, dur: 230, delay: -150 },
  { top: 14, size: 96, dur: 170, delay: -60 },
];

// vagalumes: posição (%), altura (% da base), distância percorrida e tempos
const FIREFLIES = [
  { left: 6, bottom: 14, dx: 40, dy: -30, dur: 9, delay: 0 },
  { left: 14, bottom: 26, dx: -30, dy: 24, dur: 12, delay: -3 },
  { left: 23, bottom: 18, dx: 36, dy: -20, dur: 10, delay: -6 },
  { left: 31, bottom: 30, dx: -24, dy: -26, dur: 14, delay: -2 },
  { left: 42, bottom: 16, dx: 30, dy: 28, dur: 11, delay: -8 },
  { left: 55, bottom: 24, dx: -40, dy: -18, dur: 13, delay: -5 },
  { left: 64, bottom: 15, dx: 26, dy: -32, dur: 9, delay: -1 },
  { left: 72, bottom: 28, dx: -28, dy: 22, dur: 12, delay: -7 },
  { left: 81, bottom: 19, dx: 34, dy: -24, dur: 10, delay: -4 },
  { left: 89, bottom: 27, dx: -36, dy: 26, dur: 14, delay: -9 },
  { left: 95, bottom: 17, dx: -22, dy: -30, dur: 11, delay: -2 },
];

// Fundo do tema Pokémon: céu noturno, lua, nuvens, estrela cadente, pinheiros e vagalumes.
export default function PokemonScene() {
  return (
    <div className="scene" aria-hidden="true">
      <span className="shooting-star" />

      <svg className="scene-moon" viewBox="0 0 16 16" shapeRendering="crispEdges">
        <path d={MOON} fill="#f4efc3" />
        <path d={CRATERS} fill="#d6cf96" />
      </svg>

      {CLOUDS.map((c, i) => (
        <svg
          key={i}
          className="scene-cloud"
          viewBox="0 0 24 7"
          shapeRendering="crispEdges"
          style={{ top: `${c.top}%`, width: c.size, height: (c.size * 7) / 24, '--dur': `${c.dur}s`, '--delay': `${c.delay}s` }}
        >
          <path d={CLOUD} />
        </svg>
      ))}

      <svg className="scene-trees back" width="100%" height="63" shapeRendering="crispEdges">
        <defs>
          <pattern id="trees-back" width="56" height="21" patternUnits="userSpaceOnUse" patternTransform="translate(-20 0) scale(3)">
            <path d={TREES_BACK} fill="#161b36" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#trees-back)" />
      </svg>
      <svg className="scene-trees front" width="100%" height="48" shapeRendering="crispEdges">
        <defs>
          <pattern id="trees-front" width="56" height="16" patternUnits="userSpaceOnUse" patternTransform="scale(3)">
            <path d={TREES_FRONT} fill="#0b0f22" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#trees-front)" />
      </svg>

      {FIREFLIES.map((f, i) => (
        <span
          key={i}
          className="firefly"
          style={{ left: `${f.left}%`, bottom: `${f.bottom}%`, '--dx': `${f.dx}px`, '--dy': `${f.dy}px`, '--dur': `${f.dur}s`, '--delay': `${f.delay}s` }}
        />
      ))}
    </div>
  );
}