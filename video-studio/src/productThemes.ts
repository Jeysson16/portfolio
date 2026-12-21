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
  durationInFrames: number;
  clipFrames: number;
  dualStartFrom: number;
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
    durationInFrames: 1200, // 40s full ERP walkthrough
    clipFrames: 980,
    dualStartFrom: 680,
    brand: 'DECHY',
    tagline: 'ERP completo: inventario, SUNAT, envíos y cálculo 2D.',
    introSub: 'De la operación administrativa y contenedores China-Trujillo a planos arquitectónicos 2D.',
    sideEyebrow: 'RECORRIDO COMPLETO',
    sideHeadline: 'Panel Admin,\nsucursales y stock.',
    sideBody: 'KPIs financieros, control multi-sucursal y alertas de stock en tiempo real.',
    depthHeadline: 'Todo el ciclo comercial en un sistema.',
    depthSub: 'Inventario, POS, SUNAT, logística internacional y calculadora 2D.',
    videoFile: 'recordings/dechy-live.mp4',
    secondaryImage: 'captures/dechy-admin-shipping.png',
    liveUrl: 'dechy-inventario.vercel.app',
    repoShort: 'github.com/Jeysson16/dechy-inventario',
    stack: ['React', 'TypeScript', 'Firebase', 'SUNAT', 'Leaflet'],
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
      pillBg: 'rgba(15, 23, 42, 0.90)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 185, toFrame: 310, step: 'Empresas', label: 'Gestión multi-sucursal (Trujillo, Lima y Chimbote)' },
      { fromFrame: 310, toFrame: 470, step: 'Inventario', label: 'Control de SKUs, cajas, precios mayoristas y alertas de stock' },
      { fromFrame: 470, toFrame: 620, step: 'POS + SUNAT', label: 'Módulo de ventas y emisión electrónica de comprobantes SUNAT' },
      { fromFrame: 620, toFrame: 780, step: 'Importaciones', label: 'Seguimiento de contenedores China → Trujillo con mapa y documentos' },
      { fromFrame: 780, toFrame: 1015, step: 'Calculadora 2D', label: 'Metrado de cielo raso, Plano 2D en vivo y exportación PDF/Excel' },
    ],
  },
  edusync: {
    id: 'edusync',
    durationInFrames: 1290, // 43s full Student + AI + Faculty walkthrough
    clipFrames: 1120,
    dualStartFrom: 820,
    brand: 'EduSync',
    tagline: 'El aula universitaria completa con Gemini AI.',
    introSub: 'Recorrido integral por los portales de Estudiante, Tutor IA y Docente.',
    sideEyebrow: 'PLATAFORMA COMPLETA',
    sideHeadline: 'Landing, acceso dual\ny panel diario.',
    sideBody: 'Dos experiencias completas diseñadas para universidades modernas.',
    depthHeadline: 'Estudiante, IA y Docente sincronizados.',
    depthSub: 'Asistencia, entregas, horarios, recursos y analítica en tiempo real.',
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
      pillBg: 'rgba(15, 23, 42, 0.90)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 210, toFrame: 390, step: 'Student Portal', label: 'Dashboard diario, control de asistencia y entregas pendientes' },
      { fromFrame: 390, toFrame: 570, step: 'Académico', label: 'Biblioteca de apuntes, calendario de exámenes y anuncios' },
      { fromFrame: 570, toFrame: 760, step: 'Gemini AI', label: 'Asistente de estudio respondiendo dudas técnicas al instante' },
      { fromFrame: 760, toFrame: 1100, step: 'Faculty Portal', label: 'Analítica docente: notas, asistencia semanal, tareas y alumnos' },
    ],
  },
  'catalogo-jieda': {
    id: 'catalogo-jieda',
    durationInFrames: 1200, // 40s full Jieda + DECHY catalog -> product modal -> cart
    clipFrames: 1080,
    dualStartFrom: 680,
    brand: 'DECHY · JIEDA',
    tagline: 'Catálogo completo conectado a stock y cotización.',
    introSub: 'De la portada de marca hasta filtros de 218 productos, detalle y carrito WhatsApp.',
    sideEyebrow: 'E-COMMERCE COMPLETO',
    sideHeadline: 'Marca, líneas\ny stock en vivo.',
    sideBody: 'Construido con Astro, React y Firebase para carga instantánea.',
    depthHeadline: 'De explorar a cotizar en segundos.',
    depthSub: 'Categorías, detalle por caja/unidad y carrito compartible.',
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
      { fromFrame: 190, toFrame: 380, step: 'JIEDA', label: 'Portada editorial y navegación por líneas de acabados' },
      { fromFrame: 380, toFrame: 610, step: 'DECHY Web', label: 'Secciones Nosotros, Muestras gratis y catálogo completo' },
      { fromFrame: 610, toFrame: 810, step: '218 Productos', label: 'Filtros instantáneos por Paredes, Pisos SPC y disponibilidad' },
      { fromFrame: 810, toFrame: 1015, step: 'Carrito + QR', label: 'Modal de producto, agregar al carrito y cotización WhatsApp' },
    ],
  },
  sicom: {
    id: 'sicom',
    durationInFrames: 750, // 25s full login -> chat -> channels -> translate -> new chat -> admin
    clipFrames: 500,
    dualStartFrom: 180,
    brand: 'SICOM',
    tagline: 'Suite corporativa de mensajería en Angular 19.',
    introSub: 'Login corporativo, canales en tiempo real, traducción y administración modular.',
    sideEyebrow: 'ANGULAR + .NET + SIGNALR',
    sideHeadline: 'Acceso seguro\ny canales por rol.',
    sideBody: 'Clean Architecture con JWT, SignalR y gestión por departamento.',
    depthHeadline: 'Comunicación empresarial trazable.',
    depthSub: 'Chat, traducción integrada, contactos y módulo de administración.',
    videoFile: 'recordings/sicom-live.mp4',
    secondaryImage: 'captures/sicom-1-login.png',
    liveUrl: 'chat-frontend-rose-theta.vercel.app',
    repoShort: 'github.com/Jeysson16/chat-frontend',
    stack: ['Angular 19', 'TypeScript', '.NET', 'SignalR', 'JWT'],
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
      { fromFrame: 180, toFrame: 320, step: 'Canales', label: 'Navegación en vivo entre equipos de Frontend, Auditoría y Producto' },
      { fromFrame: 320, toFrame: 440, step: 'Funciones', label: 'Control de traducción integrada y selector rápido de contactos' },
      { fromFrame: 440, toFrame: 565, step: 'Admin', label: 'Módulo de administración de empresas y configuraciones' },
    ],
  },
  vivegood: {
    id: 'vivegood',
    durationInFrames: 660, // 22s complete top-to-bottom walkthrough
    clipFrames: 400,
    dualStartFrom: 140,
    brand: 'ViveGood',
    tagline: 'Ecosistema completo de hábitos con IA.',
    introSub: 'Recorrido integral por la plataforma web y app Flutter offline-first.',
    sideEyebrow: 'BIENESTAR + IA',
    sideHeadline: 'Rutinas claras.\nProgreso real.',
    sideBody: 'Asistente IA, calendario dinámico, estadísticas y descarga directa.',
    depthHeadline: 'Flutter + Supabase + Google AI.',
    depthSub: 'Clean Architecture, BLoC y sincronización offline-first.',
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
      { fromFrame: 185, toFrame: 325, step: 'Características', label: 'Asistente IA personalizado, calendario dinámico y estadísticas' },
      { fromFrame: 325, toFrame: 475, step: 'Ecosistema', label: 'Descarga directa de app Android y canal de contacto' },
    ],
  },
};

export const FONT_CLEAN =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', sans-serif";
export const FONT_MONO = "'Cascadia Code', 'Consolas', monospace";
