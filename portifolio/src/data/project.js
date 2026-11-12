// src/data/projects.js
export const projects = [
  {
    id: 'portfolio',
    start: '2026-11',
    name: { pt: 'Portfólio pessoal', en: 'Personal portfolio' },
    description: { pt: '...', en: '...' },
    tech: ['React', 'Vite'],          // nomes de tecnologia não se traduzem
    repo: 'https://github.com/alvespcrl/...',
    image: '/projects/portfolio.gif',
  },
];
// no componente: <p>{l(project.description)}</p>