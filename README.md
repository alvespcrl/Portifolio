<h1 align="center">Portfólio Profissional · Gustavo Alves</h1>

<p align="center">
  Site de portfólio com três temas, dois idiomas e formulário de contato funcional.<br>
  Trabalho Prático 1 · Desenvolvimento e Integração de Aplicações Web · PUC Minas
</p>

<p align="center">
  <a href="https://alves-dev.vercel.app">
    <img src="https://img.shields.io/badge/Site_publicado-alves--dev.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Site publicado na Vercel" />
  </a>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

---

## 🔗 Links

| O quê | Onde |
|---|---|
| **Site publicado** | https://alves-dev.vercel.app |
| **Protótipos (Figma)** | https://www.figma.com/design/Fat01Qbi3V0P0O3wcgfWNP/Wireframe-Portifolio?node-id=0-1&t=ndoBYJOl4nm8kQsv-1 |
| **Wireframes (imagens)** | [`docs/wireframes/00-visao-geral.png`](docs/wireframes/00-visao-geral.png) |
| **Repositório** | https://github.com/alvespcrl/Portifolio |

## 📸 Prévia

| Tema escuro (padrão) | Tema claro | Tema Pokémon / Cobblemon |
|---|---|---|
| ![Tema escuro](docs/screenshots/tema-escuro.png) | ![Tema claro](docs/screenshots/tema-claro.png) | ![Tema Pokémon](docs/screenshots/tema-pokemon.png) |

## 📋 Sobre o projeto

O objetivo é apresentar minha trajetória, habilidades, projetos e formas de contato de maneira moderna e acessível. O site foi planejado com wireframes no Figma, desenvolvido com React + Vite e publicado gratuitamente na Vercel, com deploy automático a cada `push` no GitHub.

### ✨ Funcionalidades

- **Sobre Mim:** apresentação em **português e inglês**, dados rápidos, competências, formação e cursos.
- **Projetos:** linha do tempo gerada dinamicamente (do mais antigo ao mais recente), com descrição, tecnologias, link do GitHub e vídeo/imagem do projeto em funcionamento.
- **Experiências:** linha do tempo com empresa ou instituição, cargo ou atividade, período e descrição.
- **Além do código:** seção pessoal com interesses e, no tema Pokémon, uma equipe carregada da [PokéAPI](https://pokeapi.co).
- **Contato:** ícones clicáveis (e-mail, LinkedIn, GitHub) e formulário com **validação** e envio por e-mail (EmailJS).
- **3 temas** (escuro, claro e Pokémon / Cobblemon), escolhidos pelo usuário e lembrados pelo navegador.
- **2 idiomas** (PT-BR e EN) em toda a interface, também lembrados pelo navegador.
- **Design responsivo** (desktop e celular) e **acessibilidade básica**: `lang` do HTML, rótulos nos campos, mensagens para leitores de tela, link "pular para o conteúdo" e respeito a `prefers-reduced-motion`.

## 🛠️ Tecnologias utilizadas

| Camada | Tecnologia |
|---|---|
| Interface | **React** (componentes funcionais e hooks) |
| Build e servidor de desenvolvimento | **Vite** |
| Rotas | **React Router** |
| Estilo | **CSS puro** com variáveis (temas via atributo `data-theme`) |
| Envio de e-mail | **EmailJS** (executa no navegador) |
| Dados externos | **PokéAPI** (REST, consumida com `fetch`) |
| Hospedagem | **Vercel** (deploy contínuo ligado ao GitHub) |
| Versionamento | **Git** e **GitHub** |
| Protótipos | **Figma** |

## 📦 Dependências e bibliotecas

As versões exatas estão no [`portifolio/package.json`](portifolio/package.json).

| Pacote | Para que serve |
|---|---|
| `react` e `react-dom` | Biblioteca de interface |
| `react-router-dom` | Navegação entre as páginas sem recarregar |
| `@emailjs/browser` | Envio do formulário de contato por e-mail |
| `react-icons` | Ícones de marcas (GitHub, LinkedIn) |
| `lucide-react` | Ícones de interface |
| `vite` e `@vitejs/plugin-react` | Ferramentas de desenvolvimento e build (devDependencies) |

## 🗂️ Estrutura de diretórios

```text
SEU-REPOSITORIO/                 # raiz do repositório
├── README.md
├── docs/
│   ├── wireframes/              # imagens dos wireframes (Figma)
│   └── screenshots/             # prints dos três temas
└── portifolio/                  # aplicação React + Vite
    ├── public/
    │   └── projects/            # imagens, GIFs e vídeos dos projetos
    ├── src/
    │   ├── components/          # Layout, ScrollToTop, PokemonTeam
    │   ├── context/             # ThemeContext e LanguageContext (estado global)
    │   ├── data/                # about.js, projects.js, experiences.js, beyond.js
    │   ├── i18n/                # pt.js e en.js (textos da interface)
    │   ├── pages/               # Sobre, Projetos, Experiencias, AlemDoCodigo, Contato
    │   ├── services/            # emailService.js, pokeService.js (chamadas externas)
    │   ├── styles/              # themes.css, layout.css, pages.css
    │   ├── utils/               # formatMonth.js, validateContact.js
    │   ├── App.jsx              # tabela de rotas
    │   ├── index.css
    │   └── main.jsx             # ponto de entrada
    ├── .env.example             # modelo das variáveis de ambiente
    ├── index.html
    ├── package.json
    ├── vercel.json              # regra para as rotas funcionarem ao recarregar
    └── vite.config.js
```

## 🚀 Como executar localmente

**Pré-requisitos:** [Node.js](https://nodejs.org) 20 ou superior e Git.

```bash
# 1. Clonar o repositório
git clone https://github.com/alvespcrl/SEU-REPOSITORIO.git
cd SEU-REPOSITORIO/portifolio

# 2. Instalar as dependências
npm install

# 3. Criar o arquivo de variáveis de ambiente (veja a próxima seção)
cp .env.example .env.local        # no Windows (cmd): copy .env.example .env.local

# 4. Iniciar o servidor de desenvolvimento
npm run dev
```

Abra o endereço mostrado no terminal (normalmente `http://localhost:5173`).

Outros comandos:

```bash
npm run build      # gera a versão de produção na pasta dist
npm run preview    # serve localmente a versão de produção
```

## ✉️ Configurando o formulário (EmailJS)

O formulário envia a mensagem pelo [EmailJS](https://www.emailjs.com), que atua como intermediário e dispensa um servidor próprio.

1. Crie uma conta e, em **Email Services**, conecte seu e-mail e copie o **Service ID**.
2. Em **Email Templates**, crie um modelo usando as variáveis `{{from_name}}`, `{{from_email}}` e `{{message}}` (com *Reply To* igual a `{{from_email}}`) e copie o **Template ID**.
3. Em **Account**, copie a **Public Key**.
4. Preencha o `.env.local` (o arquivo **não** é versionado):

```env
VITE_EMAILJS_SERVICE_ID=seu_service_id
VITE_EMAILJS_TEMPLATE_ID=seu_template_id
VITE_EMAILJS_PUBLIC_KEY=sua_public_key
```

> As variáveis com prefixo `VITE_` ficam visíveis no código publicado. Por isso usei apenas valores feitos para serem públicos; a *Private Key* do EmailJS **não** é usada no projeto.

## ☁️ Deploy (Vercel)

1. Importe o repositório na Vercel e defina o **Root Directory** como `portifolio`.
2. Em **Settings → Environment Variables**, crie as três variáveis `VITE_EMAILJS_...` (tipo *Config*).
3. A cada `git push`, a Vercel executa `npm run build` e publica o resultado automaticamente.
4. O arquivo `vercel.json` redireciona qualquer rota para o `index.html`, para que endereços como `/projetos` funcionem ao recarregar a página.

## 🎨 Temas

Cada tema é um conjunto de variáveis CSS ativado pelo atributo `data-theme` no `<html>`. Os componentes usam apenas `var(--...)`, então não conhecem o tema ativo.

| Tema | Fundo | Card | Texto | Destaque | Borda | Forma |
|---|---|---|---|---|---|---|
| **Escuro** (padrão) | `#0b1020` | `#141b34` | `#f1f5f9` | `#4f7cff` | `#1e293b` | raio 12px, borda 1px |
| **Claro** | `#f8fafc` | `#ffffff` | `#0f172a` | `#2563eb` | `#e2e8f0` | raio 12px, borda 1px |
| **Pokémon / Cobblemon** | `#1a1c2c` | `#262b44` | `#f4f4f4` | `#ffcb05` | `#ff3864` | raio 0, borda 3px, títulos em *Press Start 2P* |

## 🌐 Idiomas

- Textos de **interface** ficam em dicionários (`src/i18n/pt.js` e `en.js`) e são lidos com a função `t('chave')`.
- **Conteúdo** (projetos, experiências, apresentação) fica em `src/data/` com `pt` e `en` lado a lado e é lido com a função `l(campo)`.
- O idioma e o tema escolhidos são salvos no `localStorage`, e o atributo `lang` do HTML acompanha o idioma.

## 🧭 Decisões de arquitetura

- **Estado global com Context API** (tema e idioma), sem bibliotecas extras de estado.
- **Dados separados da interface:** adicionar um projeto ou experiência é incluir um objeto em `src/data/`.
- **Camada de serviços** (`src/services/`): páginas não sabem como o e-mail é enviado nem de onde vêm os dados externos, o que permite trocar o EmailJS por uma API própria alterando um único arquivo.
- **Validação separada** (`src/utils/validateContact.js`): função pura, independente de idioma.
- **CSS com variáveis**, sem biblioteca de componentes, para ter controle total do visual dos três temas.

## 🧪 Como testar manualmente

- [ ] As cinco páginas abrem pelo menu e ao recarregar (F5) a rota continua funcionando.
- [ ] Os três temas e os dois idiomas alternam e continuam salvos ao recarregar.
- [ ] O formulário mostra erros ao enviar vazio, envia uma mensagem válida e limpa os campos.
- [ ] O layout se adapta ao celular, sem rolagem horizontal.
- [ ] No tema Pokémon, a página "Além do código" carrega a equipe da PokéAPI.

## 🗺️ Próximos passos

- API própria em Node.js (Express) com banco PostgreSQL para o formulário de contato (validação e limite de requisições no servidor) e contador de visitas.
- Demonstração online do projeto HardCompare.
- Testes automatizados (Vitest e Testing Library).
- Mais conteúdo na seção "Além do código".

## 👤 Autor

**Gustavo Alves** · Estudante de Engenharia de Software na PUC Minas

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gustavoalves-sousa)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/alvespcrl)

## 🙏 Créditos

- Fontes [Inter](https://rsms.me/inter/) e [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) (Google Fonts, licença SIL OFL).
- Ícones: [React Icons](https://react-icons.github.io/react-icons/) e [Lucide](https://lucide.dev).
- Dados e sprites do tema Pokémon: [PokéAPI](https://pokeapi.co). Pokémon é marca de Nintendo, Game Freak e The Pokémon Company; uso apenas ilustrativo, sem fins comerciais.
