// Prévias de 30 s de músicas, pela Search API pública do iTunes (sem chave).
const API = 'https://itunes.apple.com/search';
const CACHE_VERSION = 'v1';

const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');

// plano B caso o navegador bloqueie o fetch (CORS): JSONP
function jsonp(url) {
  return new Promise((resolve, reject) => {
    const callbackName = `itunes_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');
    const cleanup = () => {
      delete window[callbackName];
      script.remove();
    };
    window[callbackName] = (data) => {
      cleanup();
      resolve(data);
    };
    script.onerror = () => {
      cleanup();
      reject(new Error('Não foi possível carregar as músicas'));
    };
    script.src = `${url}&callback=${callbackName}`;
    document.head.appendChild(script);
  });
}

async function search(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`iTunes respondeu ${res.status}`);
    return await res.json();
  } catch {
    return jsonp(url);
  }
}

export async function getArtistTracks(artist, limit = 3) {
  const key = `music:${CACHE_VERSION}:${artist}`;

  try {
    const cached = localStorage.getItem(key);
    if (cached) return JSON.parse(cached);
  } catch { /* sem storage */ }

  const url = `${API}?term=${encodeURIComponent(artist)}&entity=song&country=BR&limit=25`;
  const data = await search(url);

  const wanted = normalize(artist);
  const seen = new Set();
  const tracks = [];

  for (const item of data.results ?? []) {
    if (!item.previewUrl || !item.artistName) continue;
    const name = normalize(item.artistName);
    const sameArtist = wanted.length < 4 ? name === wanted : name.includes(wanted);
    if (!sameArtist) continue;

    const title = normalize(item.trackName);
    if (seen.has(title)) continue; // evita a mesma música repetida (versões)
    seen.add(title);

    tracks.push({ id: item.trackId, title: item.trackName, preview: item.previewUrl });
    if (tracks.length === limit) break;
  }

  if (tracks.length > 0) {
    try { localStorage.setItem(key, JSON.stringify(tracks)); } catch { /* ignora */ }
  }
  return tracks;
}