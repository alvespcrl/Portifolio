// Tudo da seção "Além do código" fica aqui. Listas vazias fazem a parte sumir.
export const beyond = {
  intro: {
    pt: 'O que eu gosto de fazer fora do código.',
    en: 'What I enjoy doing outside of coding.',
  },

  // Jogos que mais joguei. Campos:
  // hours (número, usado na barra e nos troféus), hoursLabel (texto exibido, ex.: '3.448+'),
  // platforms (opcional), tone (cor da capa) e note (frase sobre o jogo).
  // tone: red | green | blue | purple | amber | pink
  games: [
    {
      id: 'r6',
      name: 'Rainbow Six Siege',
      platforms: ['PS4', 'PC'],
      hours: 3448,
      hoursLabel: '3.448+',
      tone: 'amber',
      note: { pt: 'Tiro tático em equipe.', en: 'Team-based tactical shooter.' },
    },
    {
      id: 'fortnite',
      name: 'Fortnite',
      platforms: ['PS4'],
      hours: 1500,
      hoursLabel: '1.500+',
      tone: 'purple',
      note: { pt: 'Battle royale com construção.', en: 'Battle royale with building.' },
    },
    {
      id: 'minecraft',
      name: 'Minecraft',
      platforms: ['PS4', 'PC'],
      hours: 1050,
      hoursLabel: '~1.000+',
      tone: 'green',
      note: { pt: 'Construir, explorar e sobreviver.', en: 'Build, explore and survive.' },
    },
    {
      id: 'rocket-league',
      name: 'Rocket League',
      platforms: ['PS4', 'PC'],
      hours: 950,
      hoursLabel: '~950',
      tone: 'blue',
      note: { pt: 'Futebol com carros.', en: 'Soccer with rocket-powered cars.' },
    },
    {
      id: 'stardew',
      name: 'Stardew Valley',
      platforms: ['PC'],
      hours: 400,
      hoursLabel: '400+',
      tone: 'pink',
      note: { pt: 'Fazenda, rotina tranquila e exploração.', en: 'Farming, a calm routine and exploration.' },
    },
  ],

  // Música. playlists = códigos das playlists PÚBLICAS do Spotify
    // Música: cada grupo mostra até 3 prévias (30 s) por artista, buscadas automaticamente.
  music: {
    groups: [
      {
        id: 'rap',
        title: { pt: 'Rap e Hip-hop', en: 'Rap & Hip-hop' },
        artists: [ "Racionais MC's", '509-E', 'Derxan', 'Djonga', 'LEALL','Yung Vegan'],
      },
      {
        id: 'mpb',
        title: { pt: 'MPB', en: 'MPB' },
        artists: ['Djavan', 'Chico Buarque', 'Jorge Ben Jor', 'Sidney Magal', 'Ney Matogrosso', 'Jorge Vercillo' ],
      },
      {
        id: 'rock',
        title: { pt: 'Rock nacional', en: 'Brazilian rock' },
        artists: ['Raul Seixas', 'Legião Urbana', 'Charlie Brown Jr.', 'Cássia Eller', 'Engenheiros do Hawaii', 'O Rappa'],
      },
    ],
  },

  interests: [],

  // Times Pokémon (números da Pokédex). São EXEMPLOS: troque pelos seus (até 6 por time).
  pokemonTeams: [
    { id: 'gen1-3', title: { pt: 'Gerações 1 a 3', en: 'Generations 1–3' }, ids: [3, 82, 91, 282, 257, 373] },
    { id: 'gen4-6', title: { pt: 'Gerações 4 a 6', en: 'Generations 4–6' }, ids: [503, 405, 448, 530, 637, 571] },
    { id: 'dream', title: { pt: 'Time dos sonhos', en: 'Dream team' }, ids: [3, 91, 925, 448, 282, 887] },
  ],
};