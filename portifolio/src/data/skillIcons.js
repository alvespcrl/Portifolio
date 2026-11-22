import {
  FaJava, FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt,
  FaGitAlt, FaGithub, FaLinux, FaDatabase, FaDiagramProject, FaCode, FaDocker,
} from 'react-icons/fa6';
import { TbBrandCSharp } from 'react-icons/tb';

// Nome da competência (igual ao de about.js) -> ícone
export const skillIcons = {
  Java: FaJava,
  Python: FaPython,
  JavaScript: FaJs,
  'C#': TbBrandCSharp,
  React: FaReact,
  HTML: FaHtml5,
  CSS: FaCss3Alt,
  SQL: FaDatabase,
  Git: FaGitAlt,
  GitHub: FaGithub,
  Linux: FaLinux,
  UML: FaDiagramProject,
  Docker: FaDocker,
};

export const fallbackIcon = FaCode;