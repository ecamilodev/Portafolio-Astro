export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  role: string;
  status: 'production' | 'active' | 'maintained' | 'archived';
  year: string;
  links?: {
    repo?: string;
    live?: string;
  };
  confidential?: boolean;
};

export const projects: Project[] = [
  {
    id: 'timi',
    title: 'TIMI',
    category: 'Plataforma de movilidad',
    description:
      'Plataforma de ride-sharing en Puerto Rico. Construí el flujo de pagos con Stripe (authorize/capture), autenticación OTP con Firebase Phone Auth, y mantengo dos apps Flutter (usuario y conductor) en producción con backend Laravel.',
    highlights: [
      'Migración de Flutter 3.10.6 → 3.41.4 con cumplimiento de Android 15 (páginas de 16 KB).',
      'Integración Stripe end-to-end: autorización al aceptar viaje, captura al completar, prevención de tarjetas duplicadas por fingerprint.',
      'OTP funcionando en Colombia y Puerto Rico tras resolver firma de keystore y SHA-1 en Firebase.',
      'Backend Laravel en HostGator + MySQL con 9 columnas nuevas en `requests` para tracking de pagos.',
    ],
    stack: ['Laravel', 'Flutter', 'Dart', 'MySQL', 'Stripe', 'Firebase'],
    role: 'Backend Developer + Mobile Maintainer',
    status: 'production',
    year: '2024–presente',
    confidential: true,
  },
  {
    id: 'cuponex',
    title: 'Cuponex',
    category: 'Marketplace',
    description:
      'Marketplace de cupones y promociones en Laravel. Desarrollo activo del sistema admin de carruseles, registro con reCAPTCHA, y validación de pagos con Stripe.',
    highlights: [
      'Sistema admin completo de carruseles con CRUD: migración, modelo con scopes, controllers y vistas Blade.',
      'Carga dinámica de carruseles en el frontend desde el panel admin.',
      'Diagnóstico estructurado de bug de registro de usuarios con sospecha de fricción en reCAPTCHA.',
    ],
    stack: ['Laravel', 'MySQL', 'Blade', 'Stripe', 'Vite'],
    role: 'Full Stack Developer',
    status: 'active',
    year: '2025–presente',
    confidential: true,
  },
  {
    id: 'elso',
    title: 'ELSo.club',
    category: 'Plataforma de cursos online',
    description:
      'Plataforma WordPress + LearnDash + BuddyPress + Stripe para cursos online con comunidad. Realicé auditoría completa de seguridad y diseñé propuesta de webinars escalables.',
    highlights: [
      'Auditoría de seguridad de stack WordPress/LearnDash sobre HostGator shared.',
      'Tarjeta de issue creada para resolver consentimiento de cookies (GDPR/CCPA).',
      'Documento de análisis comparativo de soluciones de webinars: recomendación de YouTube Live como solución inmediata gratuita, escalable a Zoom + plugin LearnDash.',
    ],
    stack: ['WordPress', 'LearnDash', 'BuddyPress', 'PHP', 'Stripe', 'Vimeo'],
    role: 'Auditor de seguridad + Backend Developer',
    status: 'maintained',
    year: '2024–presente',
    confidential: true,
  },
  {
    id: 'deuna',
    title: 'DeUna Marketing',
    category: 'Plataforma de marketing',
    description:
      'Proyecto Laravel donde lideré la auditoría de seguridad. Identifiqué un RCE crítico en livewire/livewire (CVE-2025-54068) y propuse el plan de remediación.',
    highlights: [
      'Identificación de CVE-2025-54068 (RCE en livewire) antes de despliegue a producción.',
      'Actualizaciones de dependencias aplicadas en local, pendientes de validación QA.',
      'Issue creado en Planner de Teams con labels Mantenimiento + Seguridad + Testeo/QA.',
    ],
    stack: ['Laravel', 'Livewire', 'MySQL'],
    role: 'Auditor de seguridad',
    status: 'maintained',
    year: '2025',
    confidential: true,
  },
  {
    id: 'cms-sas',
    title: 'CMS S.A.S Website',
    category: 'Sitio corporativo',
    description:
      'Sitio web para Construcciones Montajes Soluciones CMS S.A.S, donde trabajé previamente como Técnico de Soporte IT (2021–2024). Proyecto personal desarrollado con Laravel.',
    highlights: [
      'Sitio corporativo completo con secciones de servicios, proyectos y contacto.',
      'Despliegue limpio en hosting compartido con configuración de seguridad básica.',
    ],
    stack: ['Laravel', 'Blade', 'CSS', 'MySQL'],
    role: 'Full Stack Developer (proyecto personal)',
    status: 'maintained',
    year: '2025',
    links: {
      repo: 'https://github.com/ecamilodev/CMS-SAS',
    },
  },
  {
    id: 'expense-bot',
    title: 'Bot de gastos personal',
    category: 'Automatización',
    description:
      'Bot de Telegram para registrar gastos personales con escritura natural. Backend en Google Apps Script que escribe a Google Sheets en tiempo real.',
    highlights: [
      'Soporta entrada en formato pipe, coma o lenguaje natural ("compré café 5000 en La Bodega").',
      'Categorización automática y persistencia en hoja "Gastos 2026".',
      'Webhook con migración a polling para resolver desconexiones tras redeploy.',
    ],
    stack: ['Google Apps Script', 'Telegram Bot API', 'Google Sheets API'],
    role: 'Solo developer',
    status: 'active',
    year: '2026',
  },
];

export const statusLabels: Record<Project['status'], string> = {
  production: 'En producción',
  active: 'Desarrollo activo',
  maintained: 'En mantenimiento',
  archived: 'Archivado',
};
