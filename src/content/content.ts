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
    pt: "Desenvolvedor Fullstack",
    en: "Fullstack Developer",
  } as Localized,
  location: {
    pt: "Cariacica, Espírito Santo — Brasil",
    en: "Cariacica, Espírito Santo — Brazil",
  } as Localized,
  photo: "/profile_photo.webp",
  email: "igorwdummer@outlook.com",
  github: "https://github.com/IgorDummer",
  linkedin: "https://www.linkedin.com/in/igor-dummer/",
};

export const hero = {
  tagline: {
    pt: "Construo interfaces e APIs para sistemas corporativos com React, TypeScript e Node.js.",
    en: "I build interfaces and APIs for enterprise systems with React, TypeScript and Node.js.",
  } as Localized,
  prompt: {
    pt: "whoami",
    en: "whoami",
  } as Localized,
};

export const about: Localized = {
  pt: "Desenvolvedor Fullstack com experiência na construção de aplicações web escaláveis usando React, TypeScript, Node.js e C# (.NET). Atuo na IndustriALL desenvolvendo interfaces e APIs para sistemas corporativos, com foco em usabilidade, performance e código escalável. Participo de levantamento de requisitos, documentação técnica e prototipação (Figma, Excalidraw), integrando front-end e back-end via APIs REST em times ágeis.",
  en: "Fullstack Developer experienced in building scalable web applications with React, TypeScript, Node.js and C# (.NET). At IndustriALL I develop interfaces and APIs for enterprise systems, focused on usability, performance and maintainable code. I take part in requirements gathering, technical documentation and prototyping (Figma, Excalidraw), integrating front-end and back-end through REST APIs in agile teams.",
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
        pt: "Interfaces web para sistemas corporativos (React, TypeScript/JavaScript)",
        en: "Web interfaces for enterprise systems (React, TypeScript/JavaScript)",
      },
      {
        pt: "APIs e serviços back-end em C# (.NET) para os módulos das interfaces",
        en: "Back-end APIs and services in C# (.NET) for the interface modules",
      },
      {
        pt: "Levantamento e análise de requisitos junto às áreas de negócio",
        en: "Requirements gathering and analysis with business teams",
      },
      {
        pt: "Protótipos de interface (Figma, Excalidraw)",
        en: "Interface prototypes (Figma, Excalidraw)",
      },
      {
        pt: "Documentação técnica de módulos e fluxos",
        en: "Technical documentation of modules and flows",
      },
      {
        pt: "Integração front-end com APIs REST",
        en: "Front-end integration with REST APIs",
      },
      {
        pt: "Componentes reutilizáveis e padronização de interfaces",
        en: "Reusable components and interface standardization",
      },
      { pt: "Metodologias ágeis", en: "Agile methodologies" },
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
    skills: ["React", "React Native", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    label: { pt: "Backend", en: "Backend" },
    skills: ["Node.js", "C# / .NET", "REST API", "Java"],
  },
  {
    label: { pt: "Ferramentas & Práticas", en: "Tools & Practices" },
    skills: [
      "Git",
      "Figma",
      "Excalidraw",
      "Scrum / Ágil",
      "WordPress",
      "SEO",
      "Web Scraping",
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
