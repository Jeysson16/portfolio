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
  id:
    | 'dechy'
    | 'edusync'
    | 'sicom'
    | 'catalogo-jieda'
    | 'vivegood'
    | 'metalflow'
    | 'habitdial'
    | 'gm-estilos'
    | 'fitness-apis'
    | 'emprende-esperanza';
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
    durationInFrames: 1020, // 34s clean zero-spinner full ERP walkthrough
    clipFrames: 770,
    dualStartFrom: 560,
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
      { fromFrame: 180, toFrame: 280, step: 'Empresas', label: 'Gestión multi-sucursal (Trujillo, Lima y Chimbote)' },
      { fromFrame: 280, toFrame: 410, step: 'Inventario', label: 'Control de SKUs, cajas, fotos y precios mayoristas' },
      { fromFrame: 410, toFrame: 565, step: 'Ventas + SUNAT', label: 'Reporte POS y emisión electrónica SUNAT Producción' },
      { fromFrame: 565, toFrame: 700, step: 'Importaciones', label: 'Seguimiento de contenedores China → Trujillo con mapa' },
      { fromFrame: 700, toFrame: 835, step: 'Calculadora 2D', label: 'Metrado de cielo raso, Plano 2D en vivo y exportación PDF/Excel' },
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
    durationInFrames: 1050, // 35s clean zero-spinner Jieda + DECHY catalog walkthrough
    clipFrames: 820,
    dualStartFrom: 520,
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
      { fromFrame: 180, toFrame: 320, step: 'JIEDA', label: 'Portada editorial y navegación por líneas de acabados' },
      { fromFrame: 320, toFrame: 520, step: 'DECHY Web', label: 'Secciones Nosotros, Muestras gratis y catálogo completo' },
      { fromFrame: 520, toFrame: 710, step: '218 Productos', label: 'Fotos reales, precios en soles y filtros por categoría' },
      { fromFrame: 710, toFrame: 865, step: 'Cotización', label: 'Detalle de producto, disponibilidad y carrito WhatsApp' },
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
  metalflow: {
    id: 'metalflow',
    durationInFrames: 900, // 30s full industrial digital twin walkthrough
    clipFrames: 638,
    dualStartFrom: 340,
    brand: 'MetalFlow · Digital Twin',
    tagline: 'Gemelo digital industrial y planificación MRP.',
    introSub: 'Control de planta, órdenes CECO, abastecimiento MRP, compras e indicadores en tiempo real.',
    sideEyebrow: 'INDUSTRIA 4.0 · MANUFACTURA & MRP',
    sideHeadline: 'Control de planta,\nMRP y simulación.',
    sideBody: 'React, Supabase y motor de simulación para manufactura y logística de planta.',
    depthHeadline: 'De la orden CECO al abastecimiento óptimo.',
    depthSub: 'Stock de seguridad, compras sugeridas, productividad y escenarios.',
    videoFile: 'recordings/metalflow-live.mp4',
    secondaryImage: 'captures/metalflow-3-mrp.png',
    liveUrl: 'jeysson-portfolio.vercel.app/#demos',
    repoShort: 'github.com/Jeysson16',
    stack: ['React', 'Supabase', 'MRP', 'Digital Twin', 'ExcelJS'],
    palette: {
      bgFrom: '#f8fafc',
      bgTo: '#ffedd5',
      orbA: 'rgba(234, 88, 12, 0.22)',
      orbB: 'rgba(15, 23, 42, 0.14)',
      text: '#0f172a',
      muted: '#475569',
      accent: '#ea580c',
      accentSoft: 'rgba(234, 88, 12, 0.12)',
      accentText: '#ffffff',
      frameBg: '#0f172a',
      frameBorder: 'rgba(15, 23, 42, 0.18)',
      pillBg: 'rgba(15, 23, 42, 0.92)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 180, toFrame: 330, step: 'Planta & CECO', label: 'Órdenes activas, avance por fase y horas reportadas' },
      { fromFrame: 330, toFrame: 520, step: 'Planificación MRP', label: 'Stock físico, reposición, stock de seguridad y compra sugerida' },
      { fromFrame: 520, toFrame: 715, step: 'Compras & Twin', label: 'Solicitudes por fase, indicadores y simulación de escenarios' },
    ],
  },
  habitdial: {
    id: 'habitdial',
    durationInFrames: 720, // 24s circadian astrolabe walkthrough
    clipFrames: 460,
    dualStartFrom: 200,
    brand: 'HabitDial',
    tagline: 'Astrolabio circadiano 24h sincronizado a tu energía.',
    introSub: 'Reloj radial interactivo, cronotipos biológicos, entrenamiento y diario guiado por voz.',
    sideEyebrow: 'REACT 19 · FRAMER MOTION · CAPACITOR',
    sideHeadline: 'Tus 24 horas en\nun dial vivo.',
    sideBody: 'Alineación circadiana automática según cronotipo León, Oso, Lobo o Delfín.',
    depthHeadline: 'Hábitos, entreno y diario en un solo pulso.',
    depthSub: 'Diseño radial interactivo compilado para web y Android.',
    videoFile: 'recordings/habitdial-live.mp4',
    secondaryImage: 'captures/habitdial-3-workout.png',
    liveUrl: 'github.com/Jeysson16/HabitDial',
    repoShort: 'github.com/Jeysson16/HabitDial',
    stack: ['React 19', 'TypeScript', 'Framer Motion', 'Tailwind 4', 'Capacitor'],
    palette: {
      bgFrom: '#070a12',
      bgTo: '#161b2e',
      orbA: 'rgba(245, 158, 11, 0.22)',
      orbB: 'rgba(59, 130, 246, 0.22)',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#f59e0b',
      accentSoft: 'rgba(245, 158, 11, 0.14)',
      accentText: '#0f172a',
      frameBg: '#090c14',
      frameBorder: 'rgba(245, 158, 11, 0.26)',
      pillBg: 'rgba(248, 250, 252, 0.94)',
      pillText: '#0f172a',
      isLight: false,
    },
    cues: [
      { fromFrame: 180, toFrame: 315, step: 'Astrolabio 24h', label: 'Cronotipos biológicos y alertas de picos de energía' },
      { fromFrame: 315, toFrame: 430, step: 'Entreno', label: 'Registro de series, cargas y volumen por sesión' },
      { fromFrame: 430, toFrame: 535, step: 'Diario + Voz', label: 'Dictado por voz y seguimiento diario de energía' },
    ],
  },
  'gm-estilos': {
    id: 'gm-estilos',
    durationInFrames: 840, // 28s GM Estilos Laravel Blog/CMS + FilamentPHP 3 walkthrough
    clipFrames: 578,
    dualStartFrom: 290,
    brand: 'GM Estilos · FilamentPHP CMS',
    tagline: 'Catálogo tipo blog en Laravel 10 + panel FilamentPHP 3.',
    introSub: 'Portal renovado con navegación moderna, publicación CMS tipo blog (RichEditor + slugs) y gestión de pedidos PE en FilamentPHP.',
    sideEyebrow: 'LARAVEL 10 · FILAMENTPHP 3 · BLOG CMS',
    sideHeadline: 'Catálogo tipo blog\ny panel FilamentPHP.',
    sideBody: 'Sube productos, categorías y servicios desde FilamentPHP con RichEditor, slugs SEO y control de pedidos PE.',
    depthHeadline: 'De publicar en FilamentPHP al catálogo en vivo.',
    depthSub: 'Widgets en tiempo real, editor CMS, Wizard de pedidos PE y exportación Excel.',
    videoFile: 'recordings/gm-estilos-live.mp4',
    secondaryImage: 'captures/gm-estilos-4-filament-cms.png',
    liveUrl: 'github.com/Jeysson16/GManager',
    repoShort: 'github.com/Jeysson16/GManager',
    stack: ['PHP', 'Laravel 10', 'FilamentPHP 3', 'Livewire', 'MySQL'],
    palette: {
      bgFrom: '#fffbfb',
      bgTo: '#fee2e2',
      orbA: 'rgba(220, 38, 38, 0.18)',
      orbB: 'rgba(245, 158, 11, 0.18)',
      text: '#0f172a',
      muted: '#475569',
      accent: '#dc2626',
      accentSoft: 'rgba(220, 38, 38, 0.10)',
      accentText: '#ffffff',
      frameBg: '#18181b',
      frameBorder: 'rgba(220, 38, 38, 0.22)',
      pillBg: 'rgba(15, 23, 42, 0.92)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 175, toFrame: 315, step: 'Blog & Navegación', label: 'Portal renovado, navegación moderna y categorías tipo blog (/categories/{slug})' },
      { fromFrame: 315, toFrame: 445, step: 'Catálogo Laravel', label: 'Directorio filtrable /servicios publicado al instante desde el CMS' },
      { fromFrame: 445, toFrame: 605, step: 'FilamentPHP CMS', label: 'Panel /mantenimiento con widgets, RichEditor, slugs SEO y toggle is_public' },
      { fromFrame: 605, toFrame: 735, step: 'OrderResource', label: 'Wizard de pedidos PE-xxxxxx, Repeater reactivo y exportación Excel (.xlsx)' },
    ],
  },
  'fitness-apis': {
    id: 'fitness-apis',
    durationInFrames: 690, // 23s Exercises 1,324 + INS Foods 1,081 + Gemini Vision API
    clipFrames: 415,
    dualStartFrom: 170,
    brand: 'TrackerFit · APIs & IA',
    tagline: '1,324 ejercicios con media + 1,081 alimentos INS + Gemini.',
    introSub: 'Ecosistema backend que impulsa TrackerFit: catálogo visual de ejercicios, tablas peruanas y visión IA.',
    sideEyebrow: 'NODE.JS · FASTAPI · GEMINI VISION',
    sideHeadline: 'Media fitness y\nnutrición por API.',
    sideBody: 'Endpoints desplegados en Vercel con GIFs, fotos anatómicas, macros INS Perú y Gemini 1.5 Flash.',
    depthHeadline: 'Datos reales listos para apps móviles.',
    depthSub: 'Filtros por grupo muscular, tablas INS y detección de platos por foto.',
    videoFile: 'recordings/fitness-apis-live.mp4',
    secondaryImage: 'captures/api-alimentos-1-ins.png',
    liveUrl: 'api-exercises-silk.vercel.app',
    repoShort: 'github.com/Jeysson16/api-exercises',
    stack: ['Node.js', 'Python', 'FastAPI', 'Gemini Vision', 'Vercel'],
    palette: {
      bgFrom: '#070b14',
      bgTo: '#0f1f38',
      orbA: 'rgba(56, 189, 248, 0.24)',
      orbB: 'rgba(168, 85, 247, 0.20)',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#38bdf8',
      accentSoft: 'rgba(56, 189, 248, 0.14)',
      accentText: '#082f49',
      frameBg: '#090d16',
      frameBorder: 'rgba(56, 189, 248, 0.28)',
      pillBg: 'rgba(248, 250, 252, 0.94)',
      pillText: '#0f172a',
      isLight: false,
    },
    cues: [
      { fromFrame: 175, toFrame: 315, step: 'API Exercises', label: '1,324 ejercicios con GIFs, fotos anatómicas y filtros musculares' },
      { fromFrame: 315, toFrame: 420, step: 'INS Perú', label: '1,081 alimentos peruanos con kcal, proteína, carbs y grasas' },
      { fromFrame: 420, toFrame: 505, step: 'Gemini Vision', label: 'Microservicio FastAPI que estima macros desde una foto del plato' },
    ],
  },
  'emprende-esperanza': {
    id: 'emprende-esperanza',
    durationInFrames: 660, // 22s live EmprendeEsperanza marketplace walkthrough
    clipFrames: 388,
    dualStartFrom: 150,
    brand: 'EmprendeEsperanza',
    tagline: 'Marketplace geolocalizado para comercios locales.',
    introSub: 'Conecta vecinos y emprendedores de La Esperanza con mapa interactivo, categorías y pedidos.',
    sideEyebrow: 'REACT NATIVE · EXPO WEB · LEAFLET',
    sideHeadline: 'Comercio local\nen mapa en vivo.',
    sideBody: 'Acceso como invitado, filtros por rubro y ubicación exacta de negocios del distrito.',
    depthHeadline: 'Impulsando negocios de barrio con tecnología.',
    depthSub: 'Una sola base TypeScript desplegada en web y móvil.',
    videoFile: 'recordings/emprende-live.mp4',
    secondaryImage: 'captures/emprende-2-mapa.png',
    liveUrl: 'emprende-esperanza.vercel.app',
    repoShort: 'github.com/Jeysson16/EmprendeEsperanza',
    stack: ['React Native', 'Expo Web', 'TypeScript', 'Leaflet'],
    palette: {
      bgFrom: '#f0fdf4',
      bgTo: '#dcfce7',
      orbA: 'rgba(16, 185, 129, 0.22)',
      orbB: 'rgba(5, 150, 105, 0.16)',
      text: '#064e3b',
      muted: '#374151',
      accent: '#059669',
      accentSoft: 'rgba(5, 150, 105, 0.12)',
      accentText: '#ffffff',
      frameBg: '#064e3b',
      frameBorder: 'rgba(5, 150, 105, 0.24)',
      pillBg: 'rgba(6, 78, 59, 0.92)',
      pillText: '#ffffff',
      isLight: true,
    },
    cues: [
      { fromFrame: 175, toFrame: 330, step: 'Mapa en vivo', label: 'Geolocalización de bodegas, panaderías y restaurantes en La Esperanza' },
      { fromFrame: 330, toFrame: 475, step: 'Explora', label: 'Filtros instantáneos por categoría y acceso sin registro' },
    ],
  },
};

export const FONT_CLEAN =
  "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Inter', 'Helvetica Neue', sans-serif";
export const FONT_MONO = "'Cascadia Code', 'Consolas', monospace";
