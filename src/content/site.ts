export type LocalizedText = { pt: string; en: string };

export type Experience = {
  id: string;
  company: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  current?: boolean;
  projectIds?: string[];
  /** Marks placeholder/demo entries shown with a disclosure note */
  synthetic?: boolean;
};

export type ProjectCaseStudy = {
  overview: LocalizedText[];
  role: LocalizedText;
  highlights: LocalizedText[];
  notes: LocalizedText[];
};

export type ProjectGallerySlide = {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
};

export type Project = {
  id: string;
  slug: string;
  name: LocalizedText;
  /** Short summary used in project lists */
  description: LocalizedText;
  client: LocalizedText;
  startDate: LocalizedText;
  endDate: LocalizedText;
  tags: string[];
  /** Detail-page content beyond the list summary */
  caseStudy: ProjectCaseStudy;
  gallery?: ProjectGallerySlide[];
  /** Brand mark only — not a product screenshot; keep visually secondary */
  logo?: string;
  /** White fill for transparent logos / emblems */
  logoOnWhite?: boolean;
  /** Extra scale for logos that look too small in the frame */
  logoScale?: number;
  /** Marks placeholder/demo entries shown with a disclosure note */
  synthetic?: boolean;
  /** Independent client work (not under a company role) */
  freelance?: boolean;
  url?: string;
};

export type StackItem = {
  id: string;
  name: string;
  /** Percent positions inside the compact floating band */
  position: { top: string; left: string };
  motion: { duration: number; delay: number; y: number; x: number };
};

export const site = {
  name: "Marcos Vinícius Gulhotti",
  shortName: "Marcos Gulhotti",
  monogram: "MG",
  role: {
    pt: "Engenheiro de Software Sênior",
    en: "Senior Software Engineer",
  },
  location: {
    pt: "Moreira Sales, Paraná, Brasil",
    en: "Moreira Sales, Paraná, Brazil",
  },
  available: true,
  portrait: "/photos/marcos.avif",
  github: "https://github.com/MarcosGulhotti",
  email: "marcosgulhotti.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/marcosviniciusgulhotti/",
  whatsapp: "https://wa.me/5544998655217",
  cvPath: {
    pt: "/CV-Marcos-Vinicius-Gulhotti-BR.pdf",
    en: "/CV-Marcos-Vinicius-Gulhotti-Senior.pdf",
  },
} as const;

/** Core stack shown as a quiet floating band on the home page */
export const stack: StackItem[] = [
  {
    id: "react",
    name: "React",
    position: { top: "18%", left: "3%" },
    motion: { duration: 5.2, delay: 0.1, y: 5, x: 2 },
  },
  {
    id: "nextjs",
    name: "Next.js",
    position: { top: "0%", left: "15%" },
    motion: { duration: 6.1, delay: 0.35, y: 6, x: -2 },
  },
  {
    id: "typescript",
    name: "TypeScript",
    position: { top: "50%", left: "20%" },
    motion: { duration: 4.8, delay: 0.2, y: 4, x: 3 },
  },
    {
    id: "expo",
    name: "Expo",
    position: { top: "50%", left: "9%" },
    motion: { duration: 5.2, delay: 0.1, y: 5, x: 2 },
  },
  {
    id: "express",
    name: "Express",
    position: { top: "6%", left: "29%" },
    motion: { duration: 5.4, delay: 0.5, y: 5, x: -2 },
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    position: { top: "40%", left: "38%" },
    motion: { duration: 5.5, delay: 0.15, y: 5, x: 2 },
  },
  {
    id: "nodejs",
    name: "Node.js",
    position: { top: "2%", left: "47%" },
    motion: { duration: 5.6, delay: 0.45, y: 6, x: -3 },
  },
  {
    id: "nestjs",
    name: "NestJS",
    position: { top: "38%", left: "56%" },
    motion: { duration: 6.0, delay: 0.25, y: 5, x: 2 },
  },
  {
    id: "graphql",
    name: "GraphQL",
    position: { top: "0%", left: "65%" },
    motion: { duration: 6.4, delay: 0.55, y: 4, x: -2 },
  },
  {
    id: "mongodb",
    name: "MongoDB",
    position: { top: "34%", left: "74%" },
    motion: { duration: 5.0, delay: 0.3, y: 5, x: 2 },
  },
  {
    id: "jest",
    name: "Jest",
    position: { top: "4%", left: "82%" },
    motion: { duration: 5.8, delay: 0.65, y: 4, x: -2 },
  },
  {
    id: "docker",
    name: "Docker",
    position: { top: "40%", left: "90%" },
    motion: { duration: 4.6, delay: 0.4, y: 5, x: 2 },
  },
  {
    id: "vercel",
    name: "Vercel",
    position: { top: "10%", left: "94%" },
    motion: { duration: 6.2, delay: 0.2, y: 4, x: -2 },
  },
];

export const experience: Experience[] = [
  {
    id: "liore",
    company: {
      pt: "Liore",
      en: "Liore",
    },
    role: {
      pt: "Engenheiro de Software Sênior · Freelance",
      en: "Senior Software Engineer · Freelance",
    },
    period: {
      pt: "Mar 2026 · Set 2026",
      en: "Mar 2026 · Sep 2026",
    },
    summary: {
      pt: "Sistema interno de gestão para uma plataforma médica, do zero, com React, Next.js, TypeScript, Node.js e MongoDB. APIs de pacientes, agenda, pagamentos e administração, com JWT, RBAC, Mongoose e notificações em tempo real.",
      en: "Internal management system for a medical platform, built from scratch with React, Next.js, TypeScript, Node.js, and MongoDB. APIs for patients, scheduling, payments, and administration, with JWT, RBAC, Mongoose, and real-time notifications.",
    },
    projectIds: ["liore-management-platform"],
  },
  {
    id: "kyle-real-estate",
    company: {
      pt: "Kyle Real Estate",
      en: "Kyle Real Estate",
    },
    role: {
      pt: "Engenheiro de Software Sênior · Freelance",
      en: "Senior Software Engineer · Freelance",
    },
    period: {
      pt: "Mai 2026 · Jun 2026",
      en: "May 2026 · Jun 2026",
    },
    summary: {
      pt: "Site imobiliário do zero com Next.js, TypeScript e Node.js. Componentes reutilizáveis, validação, integração de APIs e regras de negócio para listagens, com ownership da arquitetura.",
      en: "Real estate website built from scratch with Next.js, TypeScript, and Node.js. Reusable components, validation, API integration, and business rules for listings, with ownership of the architecture.",
    },
    projectIds: ["kyle-co-real-estate"],
  },
  {
    id: "abercrombie-fitch",
    company: {
      pt: "Abercrombie & Fitch",
      en: "Abercrombie & Fitch",
    },
    role: {
      pt: "Engenheiro de Software Sênior",
      en: "Senior Software Engineer",
    },
    period: {
      pt: "Nov 2022 · Mar 2026",
      en: "Nov 2022 · Mar 2026",
    },
    summary: {
      pt: "Lead de frontend no pod, com quatro SPAs internas para gestão e e-commerce em React, TypeScript, Node.js e GraphQL. Padronização de 30+ microsserviços, migração de JavaScript para TypeScript e Vite, bibliotecas internas e participação na transição do e-commerce de Java para Next.js.",
      en: "Lead frontend developer in a pod, guiding the team and leading four internal SPAs for management and e-commerce with React, TypeScript, Node.js, and GraphQL. Standardized 30+ microservices, migrated legacy JavaScript to TypeScript and Vite, maintained internal libraries, and joined the core e-commerce move from Java to Next.js.",
    },
    projectIds: ["abercrombie-ecommerce", "enterprise-management-systems"],
  },
  {
    id: "conectadoc",
    company: {
      pt: "ConectaDoc",
      en: "ConectaDoc",
    },
    role: {
      pt: "Engenheiro de Software Júnior",
      en: "Junior Software Engineer",
    },
    period: {
      pt: "Mai 2022 · Nov 2022",
      en: "May 2022 · Nov 2022",
    },
    summary: {
      pt: "Migração do site da empresa para React e TypeScript, aplicativos mobile white-label em React Native e integração das interfaces com as APIs, para uma plataforma de saúde usada por clientes internacionais.",
      en: "Migrated the company website to React and TypeScript, built white-label mobile apps with React Native, and integrated the interfaces with backend APIs for a healthcare platform used by international clients.",
    },
    projectIds: ["healthcare-saas-platform"],
  },
  {
    id: "kenzie-academy",
    company: {
      pt: "Kenzie Academy Brasil",
      en: "Kenzie Academy Brazil",
    },
    role: {
      pt: "Mentor Técnico",
      en: "Technical Mentor",
    },
    period: {
      pt: "Mar 2021 · Mai 2022",
      en: "Mar 2021 · May 2022",
    },
    summary: {
      pt: "Mentoria técnica para alunos de desenvolvimento full stack. Criação de tarefas e projetos do zero e revisão de código em JavaScript, React, TypeScript, Node.js e Python.",
      en: "Technical mentorship for full-stack web development students. Created tasks and projects from scratch and reviewed code in JavaScript, React, TypeScript, Node.js, and Python.",
    },
  },
];

export const projects: Project[] = [
  {
    id: "liore-management-platform",
    slug: "liore-management-platform",
    name: {
      pt: "Plataforma de Gestão Clínica",
      en: "Clinic Management Platform",
    },
    description: {
      pt: "Sistema interno de gestão médica construído do zero: pacientes, agenda, pagamentos e fluxos administrativos, com Next.js, TypeScript, Node.js, MongoDB, JWT e notificações em tempo real.",
      en: "Internal medical management system built from scratch: patients, scheduling, payments, and administrative workflows, with Next.js, TypeScript, Node.js, MongoDB, JWT, and real-time notifications.",
    },
    client: {
      pt: "Liore",
      en: "Liore",
    },
    startDate: { pt: "Mar 2026", en: "Mar 2026" },
    endDate: { pt: "Set 2026", en: "Sep 2026" },
    logo: "/photos/liore-emblem.avif",
    logoOnWhite: true,
    logoScale: 2,
    freelance: true,
    tags: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Mongoose",
      "REST",
      "JWT",
      "Pusher",
      "React Hook Form",
      "Zod",
    ],
    gallery: [
      {
        src: "/photos/liore/dashboard.png",
        alt: {
          pt: "Início da Liore com métricas do dia, agendamentos e aniversariantes",
          en: "Liore home with daily metrics, today's appointments, and birthdays",
        },
        caption: {
          pt: "Início, visão operacional do dia",
          en: "Home, daily operations overview",
        },
      },
      {
        src: "/photos/liore/professionals.png",
        alt: {
          pt: "Lista de profissionais da Liore com função, contato e vínculos",
          en: "Liore professionals list with role, contact, and linked records",
        },
        caption: {
          pt: "Profissionais, equipe e funções",
          en: "Professionals, team and roles",
        },
      },
      {
        src: "/photos/liore/schedule.png",
        alt: {
          pt: "Agenda semanal da Liore pela manhã, com consultas coloridas por horário",
          en: "Liore weekly morning calendar with color-coded appointment blocks",
        },
        caption: {
          pt: "Agenda, calendário da manhã",
          en: "Schedule, morning calendar",
        },
      },
      {
        src: "/photos/liore/schedule-afternoon.png",
        alt: {
          pt: "Agenda semanal da Liore à tarde, com consultas e retornos até o fim do expediente",
          en: "Liore weekly afternoon calendar with visits and follow-ups through the end of the day",
        },
        caption: {
          pt: "Agenda, calendário da tarde",
          en: "Schedule, afternoon calendar",
        },
      },
      {
        src: "/photos/liore/patients.png",
        alt: {
          pt: "Lista de pacientes da Liore com busca, status e paginação",
          en: "Liore patients list with search, status, and pagination",
        },
        caption: {
          pt: "Pacientes, busca e gestão",
          en: "Patients, search and management",
        },
      },
      {
        src: "/photos/liore/patient.png",
        alt: {
          pt: "Resumo do paciente na Liore com cadastro, próxima consulta e atividade clínica",
          en: "Liore patient summary with registry, next visit, and clinical activity",
        },
        caption: {
          pt: "Paciente, resumo clínico",
          en: "Patient, clinical summary",
        },
      },
      {
        src: "/photos/liore/profile.png",
        alt: {
          pt: "Perfil do profissional na Liore com identificação, contato e tags de recomendação",
          en: "Liore professional profile with identity, contact, and recommendation tags",
        },
        caption: {
          pt: "Perfil, cadastro e tags",
          en: "Profile, registry and tags",
        },
      },
      {
        src: "/photos/liore/finance.png",
        alt: {
          pt: "Recebimentos da Liore com valores, status de pagamento e exportação",
          en: "Liore receipts with amounts, payment status, and export actions",
        },
        caption: {
          pt: "Recebimentos, financeiro da clínica",
          en: "Receipts, clinic finance",
        },
      },
      {
        src: "/photos/liore/meal-plan.png",
        alt: {
          pt: "Plano alimentar na Liore com refeições, macros e gráfico de distribuição",
          en: "Liore meal plan with meals, macros, and a distribution chart",
        },
        caption: {
          pt: "Plano alimentar, macros e refeições",
          en: "Meal plan, macros and meals",
        },
      },
      {
        src: "/photos/liore/modal-patient.png",
        alt: {
          pt: "Modal de novo paciente na Liore com dados, contato e perfil",
          en: "Liore new patient dialog with identity, contact, and profile fields",
        },
        caption: {
          pt: "Novo paciente, cadastro em etapas",
          en: "New patient, stepped registration",
        },
      },
      {
        src: "/photos/liore/modal-schedule.png",
        alt: {
          pt: "Modal de novo agendamento na Liore com tipo de consulta, situação e horário",
          en: "Liore new appointment dialog with visit type, status, and time",
        },
        caption: {
          pt: "Novo agendamento, consulta e horário",
          en: "New appointment, visit and time",
        },
      },
      {
        src: "/photos/liore/modal-professional.png",
        alt: {
          pt: "Modal de novo profissional na Liore com função, dados pessoais e contato",
          en: "Liore new professional dialog with role, personal details, and contact",
        },
        caption: {
          pt: "Novo profissional, função e dados",
          en: "New professional, role and details",
        },
      },
      {
        src: "/photos/liore/modal-calendar.png",
        alt: {
          pt: "Configurações do calendário da Liore com duração da consulta e horários de atendimento",
          en: "Liore calendar settings with default visit length and clinic hours",
        },
        caption: {
          pt: "Agenda, horários de atendimento",
          en: "Schedule, clinic hours",
        },
      },
      {
        src: "/photos/liore/modal-record.png",
        alt: {
          pt: "Prontuário da Liore com editor de texto sobre o resumo do paciente",
          en: "Liore clinical record editor over the patient summary",
        },
        caption: {
          pt: "Prontuário, registro clínico",
          en: "Clinical record, visit notes",
        },
      },
    ],
    caseStudy: {
      overview: [
        {
          pt: "Construí do zero o sistema interno de gestão da plataforma médica da Liore, da arquitetura ao deploy na Vercel.",
          en: "Built Liore's internal management system for a medical platform from scratch, from architecture through deployment on Vercel.",
        },
        {
          pt: "Como único desenvolvedor, implementei backend, modelagem em MongoDB, APIs e a interface em Next.js, TypeScript e Node.js.",
          en: "As the sole developer, I implemented the backend, MongoDB data model, APIs, and the interface with Next.js, TypeScript, and Node.js.",
        },
      ],
      role: {
        pt: "Único desenvolvedor, ownership ponta a ponta da arquitetura e da entrega.",
        en: "Sole developer with end-to-end ownership of architecture and delivery.",
      },
      highlights: [
        {
          pt: "APIs para gestão de pacientes, agenda de médicos, consultas, pagamentos e fluxos administrativos.",
          en: "APIs for patient management, doctor scheduling, appointments, payment tracking, and administrative workflows.",
        },
        {
          pt: "Regras de servidor para disponibilidade da agenda, validação de consultas, permissões e gestão de dados.",
          en: "Server-side logic for scheduling availability, appointment validation, user permissions, and data management.",
        },
        {
          pt: "Schemas MongoDB com Mongoose e APIs REST com autenticação JWT e controle de acesso por papel (RBAC).",
          en: "MongoDB schemas with Mongoose and REST APIs with JWT authentication and role-based access control (RBAC).",
        },
        {
          pt: "Notificações em tempo real com Pusher e componentes reutilizáveis em Next.js e TypeScript.",
          en: "Real-time notifications with Pusher and reusable frontend components in Next.js and TypeScript.",
        },
      ],
      notes: [
        {
          pt: "Stack principal: React, Next.js, TypeScript, Node.js, MongoDB, Mongoose, JWT e Pusher. Deploy na Vercel.",
          en: "Core stack: React, Next.js, TypeScript, Node.js, MongoDB, Mongoose, JWT, and Pusher. Deployed on Vercel.",
        },
        {
          pt: "Ownership da arquitetura ponta a ponta: backend, modelagem, APIs, frontend e deploy.",
          en: "End-to-end architecture ownership: backend, data modeling, APIs, frontend, and deployment.",
        },
      ],
    },
  },
  {
    id: "kyle-co-real-estate",
    slug: "kyle-co-real-estate",
    name: {
      pt: "Site Imobiliário",
      en: "Real Estate Website",
    },
    description: {
      pt: "Site imobiliário construído do zero com Next.js, TypeScript e Node.js, com componentes reutilizáveis, validação, integração de APIs e regras de negócio para listagens.",
      en: "Real estate website built from scratch with Next.js, TypeScript, and Node.js, with reusable components, validation, API integration, and business rules for property listings.",
    },
    client: {
      pt: "Kyle Real Estate",
      en: "Kyle Real Estate",
    },
    startDate: { pt: "Mai 2026", en: "May 2026" },
    endDate: { pt: "Jun 2026", en: "Jun 2026" },
    logo: "/photos/kyle-emblem.avif",
    logoOnWhite: true,
    logoScale: 2,
    freelance: true,
    url: "https://www.kylenrealestate.com/",
    tags: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Zod"],
    caseStudy: {
      overview: [
        {
          pt: "Construí o site da Kyle Real Estate do zero com Next.js, TypeScript e Node.js, com uma arquitetura full stack pensada para escalar.",
          en: "Built the Kyle Real Estate website from scratch with Next.js, TypeScript, and Node.js, on a full-stack architecture meant to scale.",
        },
        {
          pt: "O foco foi uma interface responsiva para quem busca imóveis, com validação, tratamento de dados, integração de APIs e regras de negócio das listagens.",
          en: "The focus was a responsive interface for people searching for properties, with validation, data handling, API integration, and business rules for listings.",
        },
      ],
      role: {
        pt: "Único desenvolvedor, ownership da arquitetura e da entrega.",
        en: "Sole developer with ownership of architecture and delivery.",
      },
      highlights: [
        {
          pt: "Componentes reutilizáveis e fluxos estruturados para manter o sistema escalável.",
          en: "Reusable frontend components and structured application flows to keep the system scalable.",
        },
        {
          pt: "Validação de formulários, tratamento de dados, integração de APIs e regras de negócio das listagens.",
          en: "Form validation, data handling, API integration, and business rules for property listings.",
        },
        {
          pt: "Interface limpa e responsiva, pensada para quem busca imóveis.",
          en: "Clean, responsive interface focused on people searching for properties.",
        },
        {
          pt: "Decisões de arquitetura das APIs em Node.js e do frontend em Next.js e TypeScript.",
          en: "Architecture decisions covering Node.js API design and the Next.js and TypeScript frontend.",
        },
      ],
      notes: [
        {
          pt: "Stack: Next.js, TypeScript, Node.js, Tailwind CSS e Zod. Deploy na Vercel.",
          en: "Stack: Next.js, TypeScript, Node.js, Tailwind CSS, and Zod. Deployed on Vercel.",
        },
        {
          pt: "Entrega inclui páginas institucionais, formulário de contato, mapa e base de SEO.",
          en: "Delivery includes institutional pages, a contact form, a map, and SEO foundations.",
        },
      ],
    },
  },
  {
    id: "abercrombie-ecommerce",
    slug: "abercrombie-ecommerce",
    name: {
      pt: "Plataforma de E-commerce",
      en: "E-commerce Platform",
    },
    description: {
      pt: "Participação na migração do e-commerce principal de Java para Next.js, levando páginas para o novo projeto para modernizar a aplicação.",
      en: "Contributed to migrating the core e-commerce project from Java to Next.js, moving pages into the new project to modernize the application.",
    },
    client: {
      pt: "Abercrombie & Fitch",
      en: "Abercrombie & Fitch",
    },
    startDate: {
      pt: "Nov 2022",
      en: "Nov 2022",
    },
    endDate: {
      pt: "Mar 2026",
      en: "Mar 2026",
    },
    logo: "/photos/abercrombie-fitch-emblem.avif",
    logoOnWhite: true,
    url: "https://www.abercrombie.com/shop/wd",
    tags: ["React", "Next.js", "TypeScript", "Node.js", "GraphQL", "Jest"],
    caseStudy: {
      overview: [
        {
          pt: "Participei da transição do e-commerce principal de Java para Next.js, migrando páginas para o novo projeto para modernizar a aplicação.",
          en: "Joined the transition of the core e-commerce project from Java to Next.js, migrating pages into the new project to modernize the application.",
        },
        {
          pt: "O trabalho usou React, TypeScript, Node.js e GraphQL, com documentação de APIs e interfaces para manter consistência entre os times.",
          en: "The work used React, TypeScript, Node.js, and GraphQL, with API and UI documentation to keep teams consistent.",
        },
      ],
      role: {
        pt: "Engenheiro de Software Sênior na migração do e-commerce para Next.js.",
        en: "Senior Software Engineer on the e-commerce migration to Next.js.",
      },
      highlights: [
        {
          pt: "Migração de páginas do e-commerce de Java para um projeto Next.js.",
          en: "Migration of e-commerce pages from Java into a Next.js project.",
        },
        {
          pt: "Desenvolvimento com React, TypeScript, Node.js e GraphQL.",
          en: "Development with React, TypeScript, Node.js, and GraphQL.",
        },
        {
          pt: "Documentação de APIs e interfaces para consistência e compartilhamento de conhecimento.",
          en: "API and UI documentation for consistency and knowledge sharing.",
        },
      ],
      notes: [
        {
          pt: "Stack: React, TypeScript, Next.js, Node.js, GraphQL e Jest.",
          en: "Stack: React, TypeScript, Next.js, Node.js, GraphQL, and Jest.",
        },
        {
          pt: "Atuação remota para os Estados Unidos, de novembro de 2022 a março de 2026.",
          en: "Remote work for the United States, from November 2022 to March 2026.",
        },
      ],
    },
  },
  {
    id: "enterprise-management-systems",
    slug: "enterprise-management-systems",
    name: {
      pt: "Sistemas Corporativos Distribuídos",
      en: "Distributed Enterprise Systems",
    },
    description: {
      pt: "Sistemas internos de gestão em arquitetura distribuída: lead de frontend no pod, quatro SPAs, 30+ microsserviços e migração de JavaScript para TypeScript e Vite.",
      en: "Internal management systems in a distributed architecture: pod frontend lead, four SPAs, 30+ microservices, and a migration from JavaScript to TypeScript and Vite.",
    },
    client: {
      pt: "Abercrombie & Fitch",
      en: "Abercrombie & Fitch",
    },
    startDate: { pt: "Nov 2022", en: "Nov 2022" },
    endDate: { pt: "Mar 2026", en: "Mar 2026" },
    logo: "/photos/abercrombie-fitch-emblem.avif",
    logoOnWhite: true,
    tags: ["React", "TypeScript", "Vite", "Node.js", "GraphQL", "Jest"],
    caseStudy: {
      overview: [
        {
          pt: "Fui lead de frontend no pod, orientando desenvolvedores e liderando quatro SPAs para operações internas.",
          en: "Served as the pod's lead frontend developer, guiding developers and leading four SPAs for internal operations.",
        },
        {
          pt: "Contribuí para a criação e padronização de mais de 30 microsserviços e migrei aplicações JavaScript legadas para TypeScript e Vite, mantendo bibliotecas internas.",
          en: "Contributed to creating and standardizing 30+ microservices and migrated legacy JavaScript applications to TypeScript and Vite, while maintaining internal libraries.",
        },
      ],
      role: {
        pt: "Engenheiro de Software Sênior e lead de frontend no pod.",
        en: "Senior Software Engineer and frontend lead in the pod.",
      },
      highlights: [
        {
          pt: "Liderança de quatro SPAs internas e orientação de outros desenvolvedores do pod.",
          en: "Led four internal SPAs and guided other developers in the pod.",
        },
        {
          pt: "Criação e padronização de mais de 30 microsserviços em arquitetura distribuída.",
          en: "Creation and standardization of 30+ microservices in a distributed architecture.",
        },
        {
          pt: "Migração de JavaScript legado para TypeScript e Vite, com manutenção de bibliotecas internas.",
          en: "Migration of legacy JavaScript to TypeScript and Vite, plus maintenance of internal libraries.",
        },
        {
          pt: "Documentação de APIs e interfaces, e uso diário de GitHub Copilot, Cursor, Claude e ChatGPT.",
          en: "API and UI documentation, with GitHub Copilot, Cursor, Claude, and ChatGPT in the daily workflow.",
        },
      ],
      notes: [
        {
          pt: "Stack: React, TypeScript, Node.js, GraphQL, Vite e Jest.",
          en: "Stack: React, TypeScript, Node.js, GraphQL, Vite, and Jest.",
        },
        {
          pt: "Atuação remota para os Estados Unidos, de novembro de 2022 a março de 2026.",
          en: "Remote work for the United States, from November 2022 to March 2026.",
        },
      ],
    },
  },
  {
    id: "healthcare-saas-platform",
    slug: "healthcare-saas-platform",
    name: {
      pt: "Plataforma SaaS para Saúde",
      en: "Healthcare SaaS Platform",
    },
    description: {
      pt: "Migração do site para React e TypeScript, aplicativos mobile white-label em React Native e integração com APIs, para clientes internacionais.",
      en: "Website migration to React and TypeScript, white-label React Native apps, and API integration for international clients.",
    },
    client: {
      pt: "ConectaDoc",
      en: "ConectaDoc",
    },
    startDate: { pt: "Mai 2022", en: "May 2022" },
    endDate: { pt: "Nov 2022", en: "Nov 2022" },
    logo: "/photos/conectadoc-emblem.avif",
    logoOnWhite: true,
    url: "https://conectadoc.com.br/",
    tags: ["React", "React Native", "TypeScript", "JavaScript"],
    caseStudy: {
      overview: [
        {
          pt: "Migrei o site da empresa para React e TypeScript, melhorando performance e manutenção de uma plataforma de saúde usada por clientes internacionais.",
          en: "Migrated the company website to React and TypeScript, improving performance and maintainability for a healthcare platform used by international clients.",
        },
        {
          pt: "Desenvolvi aplicativos mobile white-label em React Native para marcas parceiras e integrei as interfaces às APIs do backend.",
          en: "Built white-label mobile apps in React Native for partner brands and integrated the interfaces with backend APIs.",
        },
      ],
      role: {
        pt: "Engenheiro de Software Júnior na plataforma web e nos apps white-label.",
        en: "Junior Software Engineer on the website and white-label apps.",
      },
      highlights: [
        {
          pt: "Migração completa do site para React e TypeScript.",
          en: "Full website migration to React and TypeScript.",
        },
        {
          pt: "Aplicativos mobile white-label em React Native para marcas parceiras.",
          en: "White-label mobile applications in React Native for partner brands.",
        },
        {
          pt: "Integração das interfaces com as APIs e participação em decisões técnicas com stakeholders.",
          en: "Interface integration with APIs and participation in technical decisions with stakeholders.",
        },
        {
          pt: "Qualidade, refactor e estabilidade, com ownership de features.",
          en: "Code quality, refactoring, and stability, with feature ownership.",
        },
      ],
      notes: [
        {
          pt: "Stack: React, React Native, TypeScript e JavaScript.",
          en: "Stack: React, React Native, TypeScript, and JavaScript.",
        },
        {
          pt: "Plataforma de saúde em operação, com clientes internacionais.",
          en: "Live healthcare platform with international clients.",
        },
      ],
    },
  },
];

/** Projects highlighted on the home page — order preserved */
export const featuredProjectIds = [
  "liore-management-platform",
  "abercrombie-ecommerce",
  "enterprise-management-systems",
] as const;

export function getProjectsByIds(ids: readonly string[]): Project[] {
  return ids.flatMap((id) => {
    const project = projects.find((item) => item.id === id);
    return project ? [project] : [];
  });
}

