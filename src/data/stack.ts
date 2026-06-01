export type StackItem = {
  name: string;
  level: 'expert' | 'strong' | 'working' | 'learning';
  category: 'backend' | 'frontend' | 'mobile' | 'database' | 'devops' | 'tools';
};

export const stack: StackItem[] = [
  // Backend (lo más fuerte)
  { name: 'PHP', level: 'expert', category: 'backend' },
  { name: 'Laravel', level: 'expert', category: 'backend' },
  { name: 'Python', level: 'working', category: 'backend' },
  { name: 'Java', level: 'working', category: 'backend' },

  // Frontend
  { name: 'JavaScript', level: 'strong', category: 'frontend' },
  { name: 'HTML5', level: 'strong', category: 'frontend' },
  { name: 'CSS3', level: 'strong', category: 'frontend' },
  { name: 'Blade', level: 'strong', category: 'frontend' },
  { name: 'TypeScript', level: 'learning', category: 'frontend' },
  { name: 'Astro', level: 'learning', category: 'frontend' },

  // Mobile
  { name: 'Flutter', level: 'strong', category: 'mobile' },
  { name: 'Dart', level: 'strong', category: 'mobile' },

  // Database
  { name: 'MySQL', level: 'expert', category: 'database' },
  { name: 'PostgreSQL', level: 'working', category: 'database' },

  // DevOps / Infraestructura
  { name: 'Git / GitHub', level: 'strong', category: 'devops' },
  { name: 'HostGator / cPanel', level: 'strong', category: 'devops' },
  { name: 'Firebase', level: 'strong', category: 'devops' },
  { name: 'Stripe', level: 'strong', category: 'devops' },
  { name: 'Vercel', level: 'working', category: 'devops' },

  // Tools / Workflow
  { name: 'VS Code', level: 'expert', category: 'tools' },
  { name: 'Claude Code', level: 'strong', category: 'tools' },
  { name: 'Postman', level: 'strong', category: 'tools' },
  { name: 'Microsoft 365', level: 'strong', category: 'tools' },
];

export const categoryLabels: Record<StackItem['category'], string> = {
  backend: 'Backend',
  frontend: 'Frontend',
  mobile: 'Mobile',
  database: 'Bases de datos',
  devops: 'Infra & Servicios',
  tools: 'Herramientas',
};

export const levelLabels: Record<StackItem['level'], string> = {
  expert: 'Diario',
  strong: 'Sólido',
  working: 'En proyectos',
  learning: 'Aprendiendo',
};
