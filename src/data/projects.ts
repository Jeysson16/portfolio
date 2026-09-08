export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  fullDescription: string;
  outcome: string;
  image?: string;
  imageAlt?: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  accent: 'lime' | 'orange' | 'blue' | 'violet';
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'dechy',
    title: 'DECHY · Operaciones e inventario',
    eyebrow: 'Solución freelance · Full stack',
    shortDescription: 'Una plataforma para ordenar el inventario, los accesos y la operación diaria de una empresa.',
    fullDescription: 'Construí una solución conectada para centralizar el control de inventario y convertir una operación dispersa en un flujo claro: acceso seguro, gestión de información y una base preparada para crecer con el negocio.',
    outcome: 'Propósito: reducir fricción operativa y dar visibilidad sobre la información que sostiene las decisiones diarias.',
    image: '/images/projects/dechy-inventory.webp',
    imageAlt: 'Captura del acceso de la plataforma de inventario DECHY',
    tags: ['React', 'TypeScript', 'Node.js', 'Inventario'],
    repoUrl: 'https://github.com/Jeysson16/dechy-inventario',
    demoUrl: 'https://dechy-inventario.vercel.app',
    accent: 'lime',
    featured: true,
  },
  {
    id: 'etral',
    title: 'ETRAL · Backoffice industrial',
    eyebrow: 'Solución freelance · Full stack',
    shortDescription: 'Backoffice para concentrar la operación de planta en una experiencia digital controlada.',
    fullDescription: 'Desarrollé el acceso y la base de una experiencia de administración para un gemelo digital de ETRAL. La solución prioriza permisos, claridad de información y una interfaz que acompaña procesos de operación industrial.',
    outcome: 'Propósito: acercar datos y procesos de planta a las personas que necesitan actuar sobre ellos.',
    image: '/images/projects/etral-backoffice.webp',
    imageAlt: 'Captura del acceso al backoffice de ETRAL',
    tags: ['React', 'Full stack', 'Auth', 'Backoffice'],
    repoUrl: 'https://github.com/Jeysson16/etral-backoffice',
    demoUrl: 'https://etral-backoffice.vercel.app',
    accent: 'orange',
    featured: true,
  },
  {
    id: 'edusync',
    title: 'EduSync · Aula conectada',
    eyebrow: 'Producto digital · Full stack',
    shortDescription: 'Una plataforma educativa que reúne asistencia, entregas, recursos y apoyo de IA.',
    fullDescription: 'Diseñé y construí una experiencia para conectar estudiantes y docentes en una sola superficie. El producto combina flujos académicos cotidianos con un asistente de estudio basado en Gemini.',
    outcome: 'Propósito: simplificar la coordinación académica sin añadir otra herramienta más al día a día.',
    image: '/images/projects/edusync.webp',
    imageAlt: 'Captura de la página principal de EduSync',
    tags: ['React', 'Gemini AI', 'UX', 'Education'],
    repoUrl: 'https://github.com/Jeysson16/edusync',
    demoUrl: 'https://edusync-ashen.vercel.app',
    accent: 'blue',
  },
  {
    id: 'nutrivision',
    title: 'AI NutriVision',
    eyebrow: 'Producto propio · Inteligencia artificial',
    shortDescription: 'Análisis nutricional desde una imagen, diseñado como un servicio escalable.',
    fullDescription: 'Una arquitectura de servicios con FastAPI y Gemini para identificar alimentos y generar información nutricional. El foco fue resolver un problema complejo con una API clara y una base técnica preparada para integraciones.',
    outcome: 'Propósito: transformar una foto de comida en información útil para hábitos más conscientes.',
    tags: ['Python', 'FastAPI', 'Gemini AI', 'Docker'],
    repoUrl: 'https://github.com/Jeysson16/backend-comidas',
    accent: 'violet',
  },
];
