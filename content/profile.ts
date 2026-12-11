export type Experience = {
  period: string;
  periodLabel: string;
  role: string;
  company: string;
  url?: string;
  summary: string;
  stack: string[];
};

export type SkillGroup = {
  title: string;
  description: string;
  // Las herramientas de uso diario se destacan; el resto se muestra como complementario.
  core: string[];
  others: string[];
};

export type SocialLink = {
  name: "GitHub" | "LinkedIn";
  href: string;
};

// TODO: reemplazar por el dominio definitivo cuando se configure el despliegue.
export const siteUrl = "https://mario-alejandro.dev";

export const profile = {
  name: "I.S.C. Mario Alejandro Dominguez",
  fullName: "I.S.C. Mario Alejandro Dominguez Salgado",
  role: "Desarrollador Backend Senior",
  tagline:
    "Transformo requerimientos de negocio en sistemas backend escalables y de alta disponibilidad.",
  location: "Morelia, México",
  description:
    "Desarrollador Backend Senior con más de 6 años construyendo microservicios, APIs y pipelines de datos de alta disponibilidad con Node.js, TypeScript, Go y GCP.",
};

// El correo se guarda separado para que no aparezca completo en el HTML estático.
export const emailParts = { user: "marioalejandrodomi", domain: "gmail.com" };

export const socialLinks: SocialLink[] = [
  { name: "GitHub", href: "https://github.com/MarioADS" },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mario-alejandro-dominguez-salgado-8b3901182/",
  },
];

export const about: string[] = [
  "Elegí estudiar Ingeniería en Sistemas Computacionales porque sabía que quería dedicarme a programar, y la universidad solo lo confirmó. Hoy, con más de seis años de experiencia, lo que más disfruto es resolver los problemas que nadie ve, pero que hacen que todo lo demás funcione.",
  "Mi especialidad es el backend: diseñar servicios que soporten picos de tráfico, bases de datos que respondan rápido y despliegues automatizados que permitan al equipo enfocarse en lo importante. Actualmente hago esto en **El Puerto de Liverpool**, donde mantengo los microservicios de logística detrás de la experiencia de compra en línea y lidero técnicamente a un pequeño equipo.",
  "Antes de eso, desarrollé plataformas de seguros en línea, integré pasarelas de pagos y optimicé servicios de logística en empresas como **DACODES** y **Tendencys**.",
  "Fuera del trabajo juego fútbol y en mis ratos libres disfruto de los videojuegos.",
];

export const experience: Experience[] = [
  {
    period: "2023 — Actual",
    periodLabel: "Abril 2023 a la fecha",
    role: "Ingeniero Especialista Backend",
    company: "El Puerto de Liverpool",
    url: "https://www.liverpool.com.mx",
    summary:
      "Diseño y mantengo los microservicios de logística que calculan fechas de entrega para PDP y Checkout, con picos de hasta 2,200 peticiones por segundo. Lidero técnicamente a un equipo de dos desarrolladores y automatizo pipelines de datos y despliegues en GCP.",
    stack: ["TypeScript", "Node.js", "Go", "Redis", "AlloyDB", "GKE", "Pub/Sub", "Dataflow"],
  },
  {
    period: "2021 — 2026",
    periodLabel: "Noviembre 2021 a febrero 2026",
    role: "Desarrollador Backend Senior",
    company: "DACODES",
    url: "https://dacodes.com",
    summary:
      "Desarrollé la plataforma de seguros de auto Coche Seguro (inter.mx) sobre microservicios, incluyendo cotización, emisión de pólizas y una pasarela de pagos propia integrada con Stripe.",
    stack: ["Node.js", "NestJS", "TypeScript", "Firestore", "Stripe", "GCP"],
  },
  {
    period: "2022 — 2023",
    periodLabel: "Noviembre 2022 a marzo 2023",
    role: "Desarrollador Backend",
    company: "Tendencys Innovations",
    url: "https://envia.com",
    summary:
      "Mantuve y evolucioné servicios críticos de la plataforma logística envia.com, reduciendo un 60% el tiempo de respuesta de consultas en MongoDB.",
    stack: ["Node.js", "MongoDB", "JavaScript"],
  },
  {
    period: "2020 — 2021",
    periodLabel: "Agosto 2020 a noviembre 2021",
    role: "Desarrollador Full-Stack",
    company: "Cantera Digital",
    url: "https://cantera.digital/es",
    summary:
      "Desarrollé APIs REST y frontends en Angular para distintos clientes, además de dar soporte y mantenimiento evolutivo a servicios críticos en producción.",
    stack: ["Node.js", "Python", "Laravel", "MySQL", "MongoDB", "Angular"],
  },
];

export const skills: SkillGroup[] = [
  {
    title: "Lenguajes",
    description: "TypeScript es mi lenguaje principal; Go y Python para servicios y procesos de datos.",
    core: ["TypeScript", "Node.js", "Go"],
    others: ["JavaScript", "Python"],
  },
  {
    title: "Backend",
    description: "Microservicios y APIs REST diseñados para escalar y tolerar fallos.",
    core: ["Microservicios", "APIs RESTful", "NestJS", "Express"],
    others: ["Echo", "Laravel"],
  },
  {
    title: "Datos y caché",
    description: "Modelado y optimización de consultas en bases relacionales y NoSQL.",
    core: ["PostgreSQL / AlloyDB", "MongoDB", "Redis"],
    others: ["MySQL", "Firestore"],
  },
  {
    title: "Cloud y DevOps",
    description: "Despliegues automatizados en GCP y procesamiento de eventos a gran escala.",
    core: ["GCP", "Docker", "Kubernetes (GKE)", "GitHub Actions"],
    others: ["Pub/Sub", "Dataflow"],
  },
  {
    title: "Calidad",
    description: "Código mantenible, probado y revisado en equipo.",
    core: ["Pruebas unitarias e integración", "Code reviews"],
    others: ["Clean Code", "SOLID", "Clean Architecture"],
  },
];

export const navItems = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "habilidades", label: "Habilidades" },
] as const;
