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
  available: false,
  portrait: "/photos/profile-pic.PNG",
  github: "https://github.com/MarcosGulhotti",
  email: "marcosgulhotti.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/marcosviniciusgulhotti/",
  whatsapp: "https://wa.me/5544998655217",
  cvPath: {
    pt: "/CV-Marcos-Vinicius-Gulhotti-BR.pdf",
    en: "/CV-Marcos-Gulhotti-Senior.pdf",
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
    id: "describe",
    company: {
      pt: "Describe",
      en: "Describe",
    },
    role: {
      pt: "Engenheiro Full Stack Sênior",
      en: "Senior Full Stack Engineer",
    },
    period: {
      pt: "Nov 2026 · Atual",
      en: "Nov 2026 · Present",
    },
    summary: {
      pt: "Plataforma de operações para grupos médicos e hospitais nos Estados Unidos: escala com IA, cálculo de folha, métricas de desempenho e credenciamento de profissionais, com TypeScript, React, Deno e AWS.",
      en: "Operations platform for US physician groups and hospitals: AI scheduling, payroll calculation, performance metrics, and provider credentialing, with TypeScript, React, Deno, and AWS.",
    },
    current: true,
  },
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
      pt: "Jul 2025 · Atual",
      en: "Jul 2025 · Present",
    },
    summary: {
      pt: "Sistema de gestão que a equipe da Clínica Liore usa todos os dias, construído sozinho do zero: agenda, prontuário, nutrição, financeiro e estoque, com 5 papéis de acesso e escopo por médico. Next.js, TypeScript, MongoDB e Pusher.",
      en: "The management system the Clínica Liore team uses every day, built alone from scratch: scheduling, records, nutrition, finance, and inventory, with 5 access roles scoped per doctor. Next.js, TypeScript, MongoDB, and Pusher.",
    },
    current: true,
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
      pt: "Mai 2026 · Set 2026",
      en: "May 2026 · Sep 2026",
    },
    summary: {
      pt: "Site de um corretor nos Estados Unidos, do zero em Next.js e TypeScript: portfólio de 9 negócios fechados em páginas estáticas, contato por Server Action com Zod, mapa e SEO por página.",
      en: "A US realtor's website, built from scratch in Next.js and TypeScript: 9 closed deals as static pages, a Server Action contact form with Zod, a map, and per-page SEO.",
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
      pt: "Sistema de gestão usado no dia a dia da Clínica Liore, construído sozinho do zero: agenda, prontuário, nutrição, financeiro e estoque, com 5 papéis de acesso, 91 rotas de API e mais de 370 arquivos de teste.",
      en: "The management system Clínica Liore runs on every day, built alone from scratch: scheduling, clinical records, nutrition, finance, and inventory, with 5 access roles, 91 API routes, and over 370 test files.",
    },
    client: {
      pt: "Liore",
      en: "Liore",
    },
    startDate: { pt: "Jul 2025", en: "Jul 2025" },
    endDate: { pt: "Atual", en: "Present" },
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
          pt: "Início da Liore com a agenda do dia, situação de cada consulta e contato do paciente",
          en: "Liore home with the day's appointments, visit status, and patient contact",
        },
        caption: {
          pt: "Início, agenda do dia",
          en: "Home, the day's schedule",
        },
      },
      {
        src: "/photos/liore/overview.png",
        alt: {
          pt: "Visão geral da Liore com pacientes ativos, ocupação da agenda e confirmações",
          en: "Liore overview with active patients, schedule occupancy, and confirmations",
        },
        caption: {
          pt: "Visão geral, métricas da clínica",
          en: "Overview, clinic metrics",
        },
      },
      {
        src: "/photos/liore/schedule.png",
        alt: {
          pt: "Agenda semanal da Liore pela manhã, com consultas coloridas por situação",
          en: "Liore weekly morning calendar with appointments colored by status",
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
          pt: "Lista de pacientes da Liore com filtros, vínculo com o médico e paginação",
          en: "Liore patients list with filters, doctor link, and pagination",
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
          pt: "Perfil do profissional na Liore com equipe, horários de atendimento e bloqueios de agenda",
          en: "Liore professional profile with team, clinic hours, and schedule blocks",
        },
        caption: {
          pt: "Perfil, equipe e horários",
          en: "Profile, team and hours",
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
        src: "/photos/liore/finance-overview.png",
        alt: {
          pt: "Visão geral financeira da Liore com caixa do período, gráfico diário e formas de pagamento",
          en: "Liore finance overview with period cash flow, daily chart, and payment methods",
        },
        caption: {
          pt: "Financeiro, caixa do período",
          en: "Finance, period cash flow",
        },
      },
      {
        src: "/photos/liore/inventory.png",
        alt: {
          pt: "Estoque da Liore com produtos, quantidades, estoque mínimo e alertas",
          en: "Liore inventory with products, quantities, minimum stock, and alerts",
        },
        caption: {
          pt: "Estoque, produtos da clínica",
          en: "Inventory, clinic products",
        },
      },
      {
        src: "/photos/liore/modal-patient.png",
        alt: {
          pt: "Modal de novo paciente na Liore com dados, contato e perfil em etapas",
          en: "Liore new patient dialog with identity, contact, and profile in steps",
        },
        caption: {
          pt: "Novo paciente, cadastro em etapas",
          en: "New patient, stepped registration",
        },
      },
      {
        src: "/photos/liore/modal-schedule.png",
        alt: {
          pt: "Modal de novo agendamento na Liore com paciente, tipo de consulta, situação e horário",
          en: "Liore new appointment dialog with patient, visit type, status, and time",
        },
        caption: {
          pt: "Novo agendamento, consulta e horário",
          en: "New appointment, visit and time",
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
          pt: "Prontuário da Liore com editor de texto e registro datado da consulta",
          en: "Liore clinical record editor with a dated visit entry",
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
          pt: "Construí sozinho o sistema de gestão que a equipe da Clínica Liore usa todos os dias, da modelagem dos dados ao deploy na Vercel: agenda, pacientes, prontuário, nutrição, financeiro e estoque em um só lugar.",
          en: "I built, alone, the management system the Clínica Liore team uses every day, from the data model to deployment on Vercel: scheduling, patients, clinical records, nutrition, finance, and inventory in one place.",
        },
        {
          pt: "Cada pessoa vê só o que seu papel permite. Médico, secretária (SDR), financeiro, enfermagem e administrador têm permissões próprias, e secretárias e financeiro trabalham com escopo por médico: escolhem para qual profissional estão agindo e só acessam os dados dele.",
          en: "Everyone sees only what their role allows. Doctor, front desk (SDR), finance, nursing, and admin each have their own permissions, and front desk and finance work scoped per doctor: they pick which professional they are acting for and only reach that doctor's data.",
        },
        {
          pt: "O projeto soma 813 commits e 48 pull requests, com versões publicadas para a equipe e um popup de novidades a cada release.",
          en: "The project spans 813 commits and 48 pull requests, with versioned releases for the team and a release-notes popup on every version.",
        },
      ],
      role: {
        pt: "Único desenvolvedor, do produto à infraestrutura: modelagem, APIs, interface, testes, segurança e deploy.",
        en: "Sole developer, from product to infrastructure: data model, APIs, interface, tests, security, and deployment.",
      },
      highlights: [
        {
          pt: "Agenda com FullCalendar em visões de dia, semana, mês e lista, arrastar para remarcar com desfazer, bloqueios e horários de atendimento por profissional.",
          en: "A FullCalendar schedule with day, week, month, and list views, drag to reschedule with undo, blocks, and clinic hours per professional.",
        },
        {
          pt: "Prontuário e nutrição: anamnese, antropometria com comparação entre avaliações, prescrições e planos alimentares montados sobre a Tabela TACO de composição de alimentos.",
          en: "Clinical records and nutrition: anamnesis, anthropometry with side-by-side comparison, prescriptions, and meal plans built on the TACO Brazilian food composition table.",
        },
        {
          pt: "Financeiro com recebimentos, visão do caixa por período, exportação em CSV e atalho para o portal de NFS-e, e estoque com produtos, lotes, movimentações e alertas de estoque mínimo.",
          en: "Finance with receipts, period cash-flow overview, CSV export, and a shortcut to the NFS-e invoicing portal, plus inventory with products, lots, movements, and minimum-stock alerts.",
        },
        {
          pt: "Segurança pensada para dados de saúde: JWT em cookie, sessão que expira em 12 horas sem uso e no máximo em 30 dias (LGPD art. 46 e OWASP ASVS), log de cada tentativa de login, senhas com bcrypt e redefinição por código enviado por e-mail.",
          en: "Security designed for health data: JWT in a cookie, sessions that expire after 12 hours idle and 30 days at most (LGPD art. 46 and OWASP ASVS), a log of every login attempt, bcrypt passwords, and reset by an emailed code.",
        },
        {
          pt: "Notificações em tempo real com Pusher entre recepção, médico e financeiro, por exemplo quando o paciente chega ou uma consulta termina.",
          en: "Real-time notifications with Pusher between front desk, doctor, and finance, for example when a patient arrives or a visit ends.",
        },
      ],
      notes: [
        {
          pt: "Qualidade: mais de 370 arquivos de teste com Jest e Testing Library, cobrindo rotas de API e interface, e lint e formatação automáticos a cada commit com Husky.",
          en: "Quality: over 370 test files with Jest and Testing Library covering API routes and UI, plus automatic lint and formatting on every commit with Husky.",
        },
        {
          pt: "Stack: Next.js 16, React 19, TypeScript, MongoDB com Mongoose, Zod, React Hook Form, Pusher, FullCalendar e Vercel Flags para liberar funções em beta.",
          en: "Stack: Next.js 16, React 19, TypeScript, MongoDB with Mongoose, Zod, React Hook Form, Pusher, FullCalendar, and Vercel Flags to ship features to beta users first.",
        },
        {
          pt: "Tutoriais dentro do app guiam a equipe pelos fluxos principais e acompanham cada mudança de interface.",
          en: "In-app tutorials walk the team through the main flows and are updated with every interface change.",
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
      pt: "Site de um corretor nos Estados Unidos, do zero em Next.js e TypeScript: portfólio de 9 negócios fechados com páginas estáticas, formulário de contato por Server Action, mapa do escritório e SEO por página.",
      en: "A US realtor's website, built from scratch in Next.js and TypeScript: a portfolio of 9 closed deals as static pages, a Server Action contact form, an office map, and per-page SEO.",
    },
    client: {
      pt: "Kyle Real Estate",
      en: "Kyle Real Estate",
    },
    startDate: { pt: "Mai 2026", en: "May 2026" },
    endDate: { pt: "Set 2026", en: "Sep 2026" },
    logo: "/photos/kyle-emblem.avif",
    logoOnWhite: true,
    logoScale: 2,
    freelance: true,
    url: "https://www.kylenrealestate.com/",
    tags: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Zod", "MapLibre", "Vercel"],
    caseStudy: {
      overview: [
        {
          pt: "Kyle é corretor de imóveis e precisava de um site que provasse experiência antes do primeiro contato. Construí o site sozinho, do repositório vazio ao ar.",
          en: "Kyle is a realtor who needed a site that proves his track record before the first call. I built it alone, from an empty repository to production.",
        },
        {
          pt: "Em vez de uma vitrine de anúncios sem dados, o site mostra os 9 negócios que ele já fechou, cada um com preço, data, metragem, o papel dele e a história da venda, e leva o visitante até o formulário de contato.",
          en: "Instead of a listings page with no data behind it, the site shows the 9 deals he has closed, each with price, close date, square footage, his role, and the story of the sale, and walks the visitor to the contact form.",
        },
      ],
      role: {
        pt: "Único desenvolvedor: arquitetura, interface, integrações, SEO e deploy.",
        en: "Sole developer: architecture, interface, integrations, SEO, and deployment.",
      },
      highlights: [
        {
          pt: "Portfólio de 9 negócios em dados tipados, com páginas de detalhe geradas no build (generateStaticParams), servidas como HTML estático.",
          en: "A portfolio of 9 deals as typed data, with detail pages generated at build time (generateStaticParams) and served as static HTML.",
        },
        {
          pt: "Formulário de contato por Server Action, validado com Zod no servidor, com honeypot contra spam e envio por SMTP com Nodemailer.",
          en: "A Server Action contact form, validated with Zod on the server, with a honeypot against spam and delivery over SMTP with Nodemailer.",
        },
        {
          pt: "SEO por página: metadata com canonical, Open Graph e Twitter a partir de um único helper, sitemap com os imóveis e robots.",
          en: "Per-page SEO: canonical, Open Graph, and Twitter metadata from one helper, plus a sitemap that includes every property and a robots file.",
        },
        {
          pt: "Mapa do escritório com MapLibre GL e vídeo no hero que só toca quando visível e respeita prefers-reduced-motion.",
          en: "An office map with MapLibre GL, and a hero video that plays only while visible and respects prefers-reduced-motion.",
        },
      ],
      notes: [
        {
          pt: "Páginas: início, sobre (história, áreas atendidas e avaliação no Google), imóveis, detalhe de cada negócio, contato com FAQ, privacidade e termos.",
          en: "Pages: home, about (story, service areas, and Google rating), properties, a page per closed deal, contact with FAQ, privacy, and terms.",
        },
        {
          pt: "Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Radix, Zod e MapLibre. Deploy e analytics na Vercel.",
          en: "Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Radix, Zod, and MapLibre. Deployed with analytics on Vercel.",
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

