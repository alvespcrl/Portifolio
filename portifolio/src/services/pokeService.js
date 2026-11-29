const BASE = 'https://pokeapi.co/api/v2/pokemon';
const CACHE_VERSION = 'v6'; // mude o número se alterar o formato guardado

export async function getPokemon(id) {
  const key = `poke:${CACHE_VERSION}:${id}`;

  try {
    const cached = localStorage.getItem(key);
    if (cached) return JSON.parse(cached);
  } catch { /* sem storage: segue para a rede */ }

  const res = await fetch(`${BASE}/${id}`);
  if (!res.ok) throw new Error(`PokéAPI respondeu ${res.status}`);
  const data = await res.json();

  const stat = (name) => data.stats.find((item) => item.stat.name === name)?.base_stat ?? 0;
  // sprites animados (geração 5) quando existirem; senão, os parados
  const animated = data.sprites?.versions?.['generation-v']?.['black-white']?.animated;
  const artwork = data.sprites.other?.['official-artwork'];
  const sprite = animated?.front_default ?? data.sprites.front_default ?? artwork?.front_default ?? null;
  const spriteShiny = animated?.front_shiny ?? data.sprites.front_shiny ?? artwork?.front_shiny ?? sprite;

  // animated = sprite pixelado animado | static = sprite parado | artwork = ilustração grande
  let spriteKind = 'none';
  if (animated?.front_default) spriteKind = 'animated';
  else if (data.sprites.front_default) spriteKind = 'static';
  else if (artwork?.front_default) spriteKind = 'artwork';
  const pokemon = {
    id: data.id,
    name: data.species?.name ?? data.name,
    sprite,
    spriteShiny,
    spriteKind,
    types: data.types.map((item) => item.type.name),
    stats: { hp: stat('hp'), attack: stat('attack'), defense: stat('defense'), speed: stat('speed') },
    total: data.stats.reduce((sum, item) => sum + item.base_stat, 0),
    cry: data.cries?.latest ?? null,
    height: data.height, // decímetros
    weight: data.weight, // hectogramas
  };

  try { localStorage.setItem(key, JSON.stringify(pokemon)); } catch { /* ignora */ }
  return pokemon;
}