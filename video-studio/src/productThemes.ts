export interface ProductPalette {
  bgFrom: string;
  bgTo: string;
  orbA: string;
  orbB: string;
  text: string;
  muted: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  frameBg: string;
  frameBorder: string;
  pillBg: string;
  pillText: string;
  isLight: boolean;
}

export interface StepCue {
  fromFrame: number;
  toFrame: number;
  step: string;
  label: string;
}

export interface ProductCommercialConfig {
  id: 'dechy' | 'edusync' | 'sicom' | 'catalogo-jieda' | 'vivegood';
  brand: string;
  tagline: string;
  introSub: string;
  sideEyebrow: string;
  sideHeadline: string;
  sideBody: string;
  depthHeadline: string;
  depthSub: string;
  videoFile: string;
  secondaryImage: string;
  liveUrl: string;
  repoShort: string;
  stack: string[];
  palette: ProductPalette;
  cues: StepCue[];
}

export const PRODUCT_COMMERCIALS: Record<ProductCommercialConfig['id'], ProductCommercialConfig> = {
  dechy: {
    id: 'dechy',
    brand: 'DECHY',
    tagline: 'Calcula cielo raso y plano 2D en segundos.',
    introSub: 'Plataforma comercial de inventario y cotización técnica en tiempo real.',
    sideEyebrow: 'PASO A PASO EN VIVO',
    sideHeadline: 'Medidas reales.\nMetrado exacto.',
    sideBody: 'Calcula área, baldosas, perfilería T-Grid y costo estimado mientras escribes.',
    depthHeadline: 'Del plano 2D a PDF y Excel.',
    depthSub: 'Listo para obra, ventas y control multi-sucursal.',
    videoFile: 'recordings/dechy-live.mp4',
    secondaryImage: 'captures/dechy-3-materiales.png',
    liveUrl: 'dechy-inventario.vercel.app',
    repoShort: 'github.com/Jeysson16/dechy-inventario',
    stack: ['React', 'TypeScript', 'Firebase', 'PDF / Excel'],
    palette: {
      bgFrom: '#f7f5ff',
      bgTo: '#e9e4ff',
      orbA: 'rgba(124, 58, 237, 0.20)',
      orbB: 'rgba(59, 130, 246, 0.16)',
      text: '#0f172a',
      muted: '#475569',
      accent: '#6d28d9',
      accentSoft: 'rgba(109, 40, 217, 0.10)',
      accentText: '#ffffff',
      frameBg: '#0f172a',
      frameBorder: 'rgba(15, 23, 42, 0.16)',
      pillBg: 'rgba(15, 23, 42, 0.88)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 195, toFrame: 290, step: 'Paso 02', label: 'Plano arquitectónico 2D con cortes y puntos de suspensión' },
      { fromFrame: 290, toFrame: 395, step: 'Paso 03', label: 'Tabla detallada de materiales lista para PDF y Excel' },
    ],
  },
  edusync: {
    id: 'edusync',
    brand: 'EduSync',
    tagline: 'El aula universitaria conectada con IA.',
    introSub: 'Portal para estudiantes, analítica docente y tutor Gemini AI en una sola app.',
    sideEyebrow: 'FLUJO COMPLETO',
    sideHeadline: 'Asistencia, clases\ny tutoría 24/7.',
    sideBody: 'Acceso dual para alumnos y profesores con métricas claras en tiempo real.',
    depthHeadline: 'Datos claros para cada docente.',
    depthSub: 'Rendimiento académico, asistencia semanal y gestión de entregas.',
    videoFile: 'recordings/edusync-live.mp4',
    secondaryImage: 'captures/edusync-4-faculty.png',
    liveUrl: 'edusync-ashen.vercel.app',
    repoShort: 'github.com/Jeysson16/edusync',
    stack: ['React', 'TypeScript', 'Gemini AI', 'Analytics'],
    palette: {
      bgFrom: '#f4f8ff',
      bgTo: '#dbeafe',
      orbA: 'rgba(37, 99, 235, 0.22)',
      orbB: 'rgba(14, 165, 233, 0.18)',
      text: '#0f172a',
      muted: '#475569',
      accent: '#2563eb',
      accentSoft: 'rgba(37, 99, 235, 0.10)',
      accentText: '#ffffff',
      frameBg: '#0f172a',
      frameBorder: 'rgba(37, 99, 235, 0.22)',
      pillBg: 'rgba(15, 23, 42, 0.88)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 195, toFrame: 295, step: 'Paso 02', label: 'AI Study Assistant respondiendo conceptos técnicos en vivo' },
      { fromFrame: 295, toFrame: 395, step: 'Paso 03', label: 'Portal Docente con gráficos de rendimiento y asistencia' },
    ],
  },
  sicom: {
    id: 'sicom',
    brand: 'SICOM',
    tagline: 'Mensajería corporativa en tiempo real.',
    introSub: 'Arquitectura modular en Angular + .NET + SignalR con seguridad JWT.',
    sideEyebrow: 'ANGULAR + SIGNALR',
    sideHeadline: 'Canales seguros\npor departamento.',
    sideBody: 'Comunicación instantánea, traducción integrada y permisos por rol.',
    depthHeadline: 'Clean Architecture en Angular 19.',
    depthSub: 'Escalable, modular y conectado a backend .NET + SQL Server.',
    videoFile: 'recordings/sicom-live.mp4',
    secondaryImage: 'captures/sicom-1-login.png',
    liveUrl: 'chat-frontend-rose-theta.vercel.app',
    repoShort: 'github.com/Jeysson16/chat-frontend',
    stack: ['Angular', 'TypeScript', '.NET', 'SignalR', 'JWT'],
    palette: {
      bgFrom: '#0b1526',
      bgTo: '#162844',
      orbA: 'rgba(56, 189, 248, 0.24)',
      orbB: 'rgba(37, 99, 235, 0.22)',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.14)',
      accentText: '#082f49',
      frameBg: '#0f172a',
      frameBorder: 'rgba(148, 163, 184, 0.26)',
      pillBg: 'rgba(248, 250, 252, 0.94)',
      pillText: '#0f172a',
      isLight: false,
    },
    cues: [
      { fromFrame: 195, toFrame: 295, step: 'En vivo', label: 'Navegación instantánea entre canales de Ingeniería y Auditoría' },
      { fromFrame: 295, toFrame: 395, step: 'Arquitectura', label: 'Módulos desacoplados, traducción y control de sesión JWT' },
    ],
  },
  'catalogo-jieda': {
    id: 'catalogo-jieda',
    brand: 'DECHY · JIEDA',
    tagline: 'Catálogo digital conectado a stock real.',
    introSub: '218 acabados arquitectónicos navegables al instante con Astro y React.',
    sideEyebrow: 'COMERCIO DIGITAL',
    sideHeadline: 'Explora, filtra\ny cotiza en segundos.',
    sideBody: 'Wall Panels, pisos SPC y luminarias con disponibilidad real y carrito compartible.',
    depthHeadline: 'Diseño editorial + velocidad web.',
    depthSub: 'De la inspiración visual a pedidos directos por WhatsApp y QR.',
    videoFile: 'recordings/catalogo-live.mp4',
    secondaryImage: 'captures/jieda-1-hero.png',
    liveUrl: 'catalogo-dechy.vercel.app',
    repoShort: 'github.com/Jeysson16/catalogo-astro',
    stack: ['Astro', 'React', 'TypeScript', 'Firebase'],
    palette: {
      bgFrom: '#171412',
      bgTo: '#26201a',
      orbA: 'rgba(214, 184, 136, 0.20)',
      orbB: 'rgba(168, 85, 247, 0.16)',
      text: '#fafaf9',
      muted: '#a8a29e',
      accent: '#e2c496',
      accentSoft: 'rgba(226, 196, 150, 0.15)',
      accentText: '#1c1917',
      frameBg: '#0c0a09',
      frameBorder: 'rgba(226, 196, 150, 0.28)',
      pillBg: 'rgba(250, 250, 249, 0.94)',
      pillText: '#1c1917',
      isLight: false,
    },
    cues: [
      { fromFrame: 195, toFrame: 295, step: 'Catálogo vivo', label: 'Filtros rápidos por categoría, stock y precio en soles' },
      { fromFrame: 295, toFrame: 395, step: 'Conversión', label: 'Detalle de producto listo para cotizar por WhatsApp' },
    ],
  },
  vivegood: {
    id: 'vivegood',
    brand: 'ViveGood',
    tagline: 'Transforma tus hábitos con IA.',
    introSub: 'App móvil Flutter offline-first y plataforma web con seguimiento inteligente.',
    sideEyebrow: 'BIENESTAR INTELIGENTE',
    sideHeadline: 'Rutinas claras.\nProgreso real.',
    sideBody: 'Calendario dinámico, recordatorios y recomendaciones con Google AI.',
    depthHeadline: 'Clean Architecture + Supabase.',
    depthSub: 'Sincronización fluida en móvil y experiencia web limpia.',
    videoFile: 'recordings/vivegood-live.mp4',
    secondaryImage: 'captures/vivegood-2-features.png',
    liveUrl: 'vivegood-app.vercel.app',
    repoShort: 'github.com/Jeysson16/vive-good-app',
    stack: ['Flutter', 'BLoC', 'Supabase', 'Google AI'],
    palette: {
      bgFrom: '#f6f3ff',
      bgTo: '#e0f7ee',
      orbA: 'rgba(124, 58, 237, 0.18)',
      orbB: 'rgba(16, 185, 129, 0.20)',
      text: '#111827',
      muted: '#4b5563',
      accent: '#7c3aed',
      accentSoft: 'rgba(124, 58, 237, 0.10)',
      accentText: '#ffffff',
      frameBg: '#111827',
      frameBorder: 'rgba(124, 58, 237, 0.22)',
      pillBg: 'rgba(17, 24, 39, 0.90)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 195, toFrame: 295, step: 'Experiencia', label: 'Interfaz diseñada para sostener constancia diaria' },
      { fromFrame: 295, toFrame: 395, step: 'IA + Métricas', label: 'Asistente IA, calendario dinámico y estadísticas claras' },
    ],
  },
};

export const FONT_CLEAN =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', sans-serif";
export const FONT_MONO = "'Cascadia Code', 'Consolas', monospace";
