# Site-Currículo Igor Dummer — Design

**Data:** 2026-07-08
**Autor:** Igor Dummer (com Claude)

## Objetivo

Site pessoal one-page servindo como currículo/portfólio de desenvolvedor.
Posiciona Igor como **Desenvolvedor Fullstack** (LinkedIn diz Front-end; Node.js
nas skills sustenta o framing fullstack). Inclui seção de projetos editável.

## Decisões

| Tema | Decisão |
|------|---------|
| Stack | Next.js (App Router) + TypeScript + Tailwind CSS |
| Estrutura | One-pager, scroll único, nav com âncoras |
| Deploy | Vercel |
| Tema visual | Dark minimalista, accent verde esmeralda (emerald), muito whitespace |
| Tipografia | Sans para corpo, mono para destaques |
| Idioma | PT + EN toggle |
| Contato | Só links (email, GitHub, LinkedIn) — zero backend |
| Projetos | Cards placeholder editáveis (2-3) |

## Arquitetura

### Separação conteúdo / UI
Todo texto vive em `content.ts` (ou `src/content/`), tipado, com campos
`{ pt: string, en: string }`. UI consome via um hook/context de idioma.
Editar CV = editar dados, sem tocar componentes.

### i18n (YAGNI — sem lib)
- `LanguageContext` (React Context) guarda idioma atual (`'pt' | 'en'`), default `pt`.
- Persistência opcional em `localStorage`.
- Botão toggle no `Nav`.
- Helper `t(field: {pt, en})` retorna string do idioma ativo.
- Sem `next-intl`/`i18next` — conteúdo é pequeno e estático.

### Componentes (uma responsabilidade cada)
- `Nav` — links de âncora, scroll suave, toggle de idioma.
- `Hero` — foto (`profile_photo.webp`), nome, título "Desenvolvedor Fullstack",
  subtítulo, CTAs (GitHub / LinkedIn / contato).
- `Section` — wrapper com título + espaçamento consistente.
- `About` — bio adaptada ao framing fullstack.
- `ExperienceItem` — item de timeline (empresa, cargo, período, bullets).
- `Education` / item de formação.
- `SkillGroup` — grupo de badges (Frontend / Backend / Ferramentas).
- `ProjectCard` — card de projeto (título, descrição, tags, links).
- `ContactLinks` — email, GitHub, LinkedIn como botões/ícones.
- `Footer`.

### Dados (conteúdo real do LinkedIn)

**Perfil**
- Nome: Igor Dummer
- Título: Desenvolvedor Fullstack
- Local: Cariacica, Espírito Santo, Brasil
- GitHub: https://github.com/IgorDummer
- LinkedIn: https://www.linkedin.com/in/igor-dummer/

**Experiência**
1. **IndustriALL — Analista Desenvolvedor (Front-end)** · abr 2025 – atual · Vitória, ES · Híbrido
   - Interfaces web para sistemas corporativos (React, TypeScript/JavaScript)
   - Levantamento e análise de requisitos junto às áreas de negócio
   - Protótipos de interface (Figma, Excalidraw)
   - Documentação técnica de módulos e fluxos
   - Integração front-end com APIs REST
   - Componentes reutilizáveis e padronização de interfaces
   - Metodologias ágeis
2. **IndustriALL — Estagiário Desenvolvedor (Front-end)** · out 2023 – abr 2025
   - Suporte no desenvolvimento de interfaces web (React)
   - Implementação de componentes e ajustes de interface
   - Apoio na integração com APIs e manutenção
   - Colaboração em ambiente ágil
3. **UFES — Monitor Bolsista, Apoio Técnico em Informática (PaEPE)** · jun 2022 – out 2023 · Vitória, ES
   - Apoio técnico ao Laboratório de Informática do CCHN (LIEG)
   - Manutenção/configuração de computadores e rede
   - Suporte técnico a estudantes, professores e admin
   - Automação com web scraping (portal Lepisma)
4. **CT Junior — Consultor de projetos | Desenvolvedor Front-end** · jan 2021 – set 2021 · ES
   - Sites institucionais (HTML, CSS, JavaScript)
   - Sites em WordPress para clientes
   - Boas práticas de SEO
   - Design e prototipação de layout

**Formação**
- **UFES** — Bacharelado em Ciência da Computação · 2019 – 2025
- **Ifes** — Manutenção Eletromecânica Ferroviária · 2015 – 2018

**Skills (agrupadas)**
- Frontend: React, React Native, TypeScript, JavaScript, HTML, CSS
- Backend: Node.js, REST API, Java
- Ferramentas/Práticas: Git, Figma, Excalidraw, Scrum/Ágil, WordPress, SEO, Web Scraping

**Bio (fullstack framing)**
Desenvolvedor Fullstack com experiência na construção de aplicações web
escaláveis usando React, TypeScript e Node.js. Atua na IndustriALL desenvolvendo
interfaces para sistemas corporativos, com foco em usabilidade, performance e
código escalável. Participa de levantamento de requisitos, documentação técnica
e prototipação (Figma, Excalidraw), integrando front-end e back-end via APIs REST
em times ágeis.

## Extras
- Metadata SEO (title, description, Open Graph).
- Responsivo mobile-first.
- Scroll suave entre seções.
- Foto: `profile_photo.webp` (já no repo).

## Fora de escopo (YAGNI)
- Blog
- CV PDF para download
- Formulário de contato / backend
- Light theme
- CMS

## Critério de sucesso
- Build Next.js sem erros, roda `npm run dev`.
- Todas seções renderizam com conteúdo real.
- Toggle PT/EN troca todo o texto.
- Responsivo (mobile + desktop).
- Deploy-ready pra Vercel.
