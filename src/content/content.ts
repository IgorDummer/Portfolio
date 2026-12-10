// All copy lives here, typed and localized. Editing the CV = editing this file.
// Components never hardcode text — they read from `content` via the `t()` helper.

export type Localized = { pt: string; en: string };

export type ExperienceEntry = {
  company: string;
  role: Localized;
  period: Localized;
  location: Localized;
  bullets: Localized[];
};

export type EducationEntry = {
  school: Localized;
  course: Localized;
  period: string;
};

export type SkillGroupData = {
  label: Localized;
  skills: string[];
};

export type Project = {
  title: string;
  description: Localized;
  tags: string[];
  url: string; // live site
  image?: string; // static preview instead of the live iframe
  year?: string;
};

export type NavItem = { id: string; label: Localized };

export const profile = {
  name: "Igor Dummer",
  title: {
    pt: "Desenvolvedor Front-end",
    en: "Front-end Developer",
  } as Localized,
  location: {
    pt: "Cariacica, Espírito Santo — Brasil",
    en: "Cariacica, Espírito Santo — Brazil",
  } as Localized,
  photo: "/igor-dummer.webp",
  email: "igorwdummer@outlook.com",
  github: "https://github.com/IgorDummer",
  linkedin: "https://www.linkedin.com/in/igor-dummer/",
};

export const hero = {
  // Typed in turn under the name, ending back on the title.
  roles: [
    profile.title,
    { pt: "React + TypeScript", en: "React + TypeScript" },
    { pt: "Liderança técnica", en: "Technical leadership" },
    profile.title,
  ] as Localized[],
  tagline: {
    pt: "Construo interfaces para sistemas corporativos com React e TypeScript.",
    en: "I build interfaces for enterprise systems with React and TypeScript.",
  } as Localized,
  prompt: {
    pt: "whoami",
    en: "whoami",
  } as Localized,
};

export const about: Localized = {
  pt: "Desenvolvedor Front-end com experiência na construção de aplicações web escaláveis usando React, TypeScript e Node.js. Na IndustriALL, atuo no front-end de uma plataforma corporativa: lidero tecnicamente o time, desenvolvo interfaces e proponho melhorias de arquitetura. Também participo do levantamento de requisitos, da prototipação (Figma, Excalidraw) e de reuniões com clientes, e uso agentes de IA para automatizar processos de desenvolvimento.",
  en: "Front-end Developer experienced in building scalable web applications with React, TypeScript and Node.js. At IndustriALL I work on the front-end of an enterprise platform: I lead the team technically, develop interfaces and propose architecture improvements. I also take part in requirements gathering, prototyping (Figma, Excalidraw) and client meetings, and use AI agents to automate development processes.",
};

export const experience: ExperienceEntry[] = [
  {
    company: "IndustriALL",
    role: {
      pt: "Analista Desenvolvedor Pleno",
      en: "Mid-level Developer Analyst",
    },
    period: { pt: "abr 2025 – atual", en: "Apr 2025 – present" },
    location: { pt: "Vitória, ES · Híbrido", en: "Vitória, ES · Hybrid" },
    bullets: [
      {
        pt: "Interfaces web para sistemas corporativos (React, TypeScript/JavaScript), integradas a APIs REST",
        en: "Web interfaces for enterprise systems (React, TypeScript/JavaScript), integrated with REST APIs",
      },
      {
        pt: "Liderança técnica do time de front-end e orientação de desenvolvedores",
        en: "Technical leadership of the front-end team and developer mentoring",
      },
      {
        pt: "Estudos e propostas de refatoração, componentes reutilizáveis e padronização da plataforma",
        en: "Refactoring studies and proposals, reusable components and platform standardization",
      },
      {
        pt: "Levantamento, análise e documentação de requisitos, com detalhamento de demandas no Jira",
        en: "Requirements gathering, analysis and documentation, with task breakdown in Jira",
      },
      {
        pt: "Reuniões com clientes, prototipação (Figma, Excalidraw) e documentos para aprovação",
        en: "Client meetings, prototyping (Figma, Excalidraw) and documents for approval",
      },
      {
        pt: "Validação de entregas, investigação de problemas críticos e hotfixes",
        en: "Delivery validation, critical issue investigation and hotfixes",
      },
      {
        pt: "Pipelines de CI/CD com Azure DevOps",
        en: "CI/CD pipelines with Azure DevOps",
      },
      {
        pt: "Internacionalização (i18n) do front-end",
        en: "Front-end internationalization (i18n)",
      },
      {
        pt: "Skills e agentes de IA para automação, prototipação e documentação",
        en: "AI skills and agents for automation, prototyping and documentation",
      },
    ],
  },
  {
    company: "IndustriALL",
    role: {
      pt: "Estagiário Desenvolvedor (Front-end)",
      en: "Developer Intern (Front-end)",
    },
    period: { pt: "out 2023 – abr 2025", en: "Oct 2023 – Apr 2025" },
    location: { pt: "Vitória, ES", en: "Vitória, ES" },
    bullets: [
      {
        pt: "Suporte no desenvolvimento de interfaces web (React)",
        en: "Support in web interface development (React)",
      },
      {
        pt: "Implementação de componentes e ajustes de interface",
        en: "Component implementation and interface adjustments",
      },
      {
        pt: "Apoio na integração com APIs e manutenção",
        en: "Support with API integration and maintenance",
      },
      {
        pt: "Colaboração em ambiente ágil",
        en: "Collaboration in an agile environment",
      },
    ],
  },
  {
    company: "UFES",
    role: {
      pt: "Monitor Bolsista — Apoio Técnico em Informática (PaEPE)",
      en: "Scholarship Monitor — IT Technical Support (PaEPE)",
    },
    period: { pt: "jun 2022 – out 2023", en: "Jun 2022 – Oct 2023" },
    location: { pt: "Vitória, ES", en: "Vitória, ES" },
    bullets: [
      {
        pt: "Apoio técnico ao Laboratório de Informática do CCHN (LIEG)",
        en: "Technical support for the CCHN computer lab (LIEG)",
      },
      {
        pt: "Manutenção e configuração de computadores e rede",
        en: "Maintenance and configuration of computers and network",
      },
      {
        pt: "Suporte técnico a estudantes, professores e administração",
        en: "Technical support for students, professors and staff",
      },
      {
        pt: "Automação com web scraping (portal Lepisma)",
        en: "Automation with web scraping (Lepisma portal)",
      },
    ],
  },
  {
    company: "CT Junior",
    role: {
      pt: "Consultor de projetos | Desenvolvedor Front-end",
      en: "Project Consultant | Front-end Developer",
    },
    period: { pt: "jan 2021 – set 2021", en: "Jan 2021 – Sep 2021" },
    location: { pt: "Espírito Santo", en: "Espírito Santo" },
    bullets: [
      {
        pt: "Sites institucionais (HTML, CSS, JavaScript)",
        en: "Institutional websites (HTML, CSS, JavaScript)",
      },
      {
        pt: "Sites em WordPress para clientes",
        en: "WordPress websites for clients",
      },
      { pt: "Boas práticas de SEO", en: "SEO best practices" },
      {
        pt: "Design e prototipação de layout",
        en: "Layout design and prototyping",
      },
    ],
  },
];

export const education: EducationEntry[] = [
  {
    school: {
      pt: "Universidade Federal do Espírito Santo",
      en: "Federal University of Espírito Santo",
    },
    course: {
      pt: "Bacharelado em Ciência da Computação",
      en: "B.Sc. in Computer Science",
    },
    period: "2019 – 2025",
  },
  {
    school: {
      pt: "Instituto Federal do Espírito Santo",
      en: "Federal Institute of Espírito Santo",
    },
    course: {
      pt: "Ensino Médio Técnico",
      en: "Technical High School",
    },
    period: "2015 – 2018",
  },
];

export const skillGroups: SkillGroupData[] = [
  {
    label: { pt: "Frontend", en: "Frontend" },
    skills: ["React", "React Native", "TypeScript", "JavaScript", "HTML", "CSS", "i18n"],
  },
  {
    label: { pt: "Backend", en: "Backend" },
    skills: ["Node.js", "REST API", "Java"],
  },
  {
    label: { pt: "Ferramentas & Práticas", en: "Tools & Practices" },
    skills: [
      "Git",
      "Azure DevOps",
      "Jira",
      "Figma",
      "Excalidraw",
      "Scrum / Ágil",
      "WordPress",
      "SEO",
      "Web Scraping",
      "IA / AI Agents",
    ],
  },
];

// Selected work. Each entry links to the live site. Edit freely.
export const projects: Project[] = [
  {
    title: "Carta de Corso",
    description: {
      pt: "Jogo de tabuleiro de rotas marítimas no Caribe pirata, para 2 ou 3 jogadores. Mapa SVG desenhado à mão, motor de regras puro testado com centenas de partidas simuladas, adversários com IA e modo online com salas por convite.",
      en: "Pirate Caribbean sea-route board game for 2 or 3 players. Hand-drawn SVG map, a pure rules engine tested against hundreds of simulated games, AI opponents and an online mode with invite-link rooms.",
    },
    tags: ["JavaScript", "SVG", "Node.js", "Redis", "IA"],
    url: "https://carta-de-corso.vercel.app/",
    image: "/projects/carta-de-corso.webp",
    year: "2026",
  },
  {
    title: "Isabella Gervásio",
    description: {
      pt: "Site institucional para psicóloga clínica: landing page responsiva com foco em conversão, agendamento via WhatsApp e boas práticas de SEO.",
      en: "Marketing site for a clinical psychologist: a responsive landing page focused on conversion, WhatsApp scheduling and SEO best practices.",
    },
    tags: ["React", "TypeScript", "SEO", "Responsivo"],
    url: "https://isabellagervasio.com.br/",
    year: "2026",
  },
];

export const nav: NavItem[] = [
  { id: "about", label: { pt: "sobre", en: "about" } },
  { id: "experience", label: { pt: "experiência", en: "experience" } },
  { id: "skills", label: { pt: "skills", en: "skills" } },
  { id: "projects", label: { pt: "projetos", en: "projects" } },
  { id: "education", label: { pt: "formação", en: "education" } },
  { id: "contact", label: { pt: "contato", en: "contact" } },
];

export const sectionTitles: Record<string, Localized> = {
  about: { pt: "Sobre", en: "About" },
  experience: { pt: "Experiência", en: "Experience" },
  skills: { pt: "Skills", en: "Skills" },
  projects: { pt: "Projetos", en: "Projects" },
  education: { pt: "Formação", en: "Education" },
  contact: { pt: "Contato", en: "Contact" },
};

export const ui = {
  contactIntro: {
    pt: "Aberto a novas oportunidades e conversas. Me chama por aqui:",
    en: "Open to new opportunities and conversations. Reach me here:",
  } as Localized,
  footerNote: {
    pt: "Feito com Next.js e Tailwind CSS.",
    en: "Built with Next.js and Tailwind CSS.",
  } as Localized,
};
