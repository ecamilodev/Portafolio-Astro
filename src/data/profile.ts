export const profile = {
  name: 'Eduard Camilo Sánchez García',
  shortName: 'Camilo Sánchez',
  handle: 'ecamilodev',
  role: 'Backend / Full Stack Developer',
  location: 'Bogotá, Colombia',
  workMode: 'Remoto · Disponible para LATAM/USA',
  timezone: 'UTC-5',
  tagline: 'Ingeniero de Sistemas. Construyo plataformas reales que mueven dinero, gente y datos.',
  bio: `Trabajo desde Colombia para Steps Consulting Corp (Puerto Rico) construyendo backends en PHP/Laravel y apps móviles en Flutter. Me especializo en sistemas en producción — pagos, autenticación, geolocalización, integraciones — donde un bug cuesta dinero real. Aprendí a debuggear leyendo logs de producción, no tutoriales.`,
  email: 'sanchezeduard68@gmail.com',
  links: {
    github: 'https://github.com/ecamilodev',
    linkedin: 'https://www.linkedin.com/in/eduard-camilo-sanchez-garcia-651405335/',
    whatsapp: '', // opcional: agregar si quieres
  },
  status: {
    available: true,
    label: 'Disponible para nuevos proyectos',
  },
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'Básico-Intermedio · mejorando activamente' },
  ],
} as const;
