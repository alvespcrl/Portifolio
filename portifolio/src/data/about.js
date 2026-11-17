export const about = {
  name: 'Gustavo Alves',
  photo: '/projects/foto-gustavo.jpg',
  headline: {
    pt: 'Estudante de Engenharia de Software',
    en: 'Software Engineering Student',
  },
  summary: {
    pt: [
      'Sou estudante de Engenharia de Software na PUC Minas e Técnico em Informática pelo Senac Minas. Meu foco é desenvolvimento de software, com interesse especial em back-end: lógica de sistemas, bancos de dados e APIs.',
      'No projeto ANUBIS, uma solução de hardware e software para pessoas com deficiência visual, fui responsável pela lógica do sistema, pelo backend e pela integração com o banco de dados. Hoje estudo Java, orientação a objetos, modelagem UML e React.',
    ],
    en: [
      "I'm a Software Engineering student at PUC Minas with a technical degree in Computer Science from Senac Minas. My focus is software development, with a special interest in back-end: system logic, databases and APIs.",
      'In the ANUBIS project, a hardware and software solution for visually impaired people, I was responsible for the system logic, the backend and the database integration. Today I study Java, object-oriented programming, UML modeling and React.',
    ],
  },
  skills: [
    { id: 'lang', group: { pt: 'Linguagens', en: 'Languages' }, items: ['Java', 'Python', 'JavaScript', 'C#'] },
    { id: 'web', group: { pt: 'Web e dados', en: 'Web & data' }, items: ['React', 'HTML', 'CSS', 'SQL'] },
    { id: 'tools', group: { pt: 'Ferramentas', en: 'Tools' }, items: ['Git', 'GitHub', 'Linux', 'UML'] },
  ],
  education: [
    {
      id: 'puc',
      org: 'PUC Minas',
      course: { pt: 'Bacharelado em Engenharia de Software', en: "Bachelor's in Software Engineering" },
      start: '2026-02',
      end: '2029-12',
    },
    {
      id: 'senac',
      org: 'Senac Minas',
      course: { pt: 'Técnico em Informática', en: 'Technical Degree in Computer Science' },
      start: '2024-08',
      end: '2025-12',
    },
  ],
  links: {
    github: 'https://github.com/alvespcrl',
    linkedin: 'https://www.linkedin.com/in/gustavo-alves-sousa',
    email: 'galvescsousa@gmail.com',
    whatsapp: 'https://wa.me/5531994575620', 
  },
};