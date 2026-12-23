import type { AccentKey } from './theme';

export type MotionStyle = 'spin-left' | 'slide-zoom' | 'spin-right' | 'pan-detail';

export interface RealScreenSlide {
  image: string; // path inside video-studio/public/
  stepLabel: string;
  headline: string;
  caption: string;
  windowUrl: string;
  motion: MotionStyle;
  focusX?: number; // percentage for zoom focus
  focusY?: number;
}

export interface RealProjectConfig {
  id: 'dechy' | 'edusync' | 'catalogo-jieda' | 'vivegood';
  eyebrow: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  accent: AccentKey;
  tags: string[];
  repoShort: string;
  liveUrl: string;
  slides: RealScreenSlide[];
}

export const REAL_PROJECTS: Record<RealProjectConfig['id'], RealProjectConfig> = {
  dechy: {
    id: 'dechy',
    eyebrow: 'SOLUCIÓN EMPRESARIAL · REACT + FIREBASE',
    title: 'DECHY · Inventario y Calculadora 2D',
    subtitle: 'Sistema integral de inventario, tienda comercial y cálculo técnico de cielo raso con plano 2D.',
    problem: 'Cotizar cielo raso modular, cortes y materiales manualmente genera errores, mermas y demoras.',
    solution: 'App real con calculadora técnica en vivo, plano arquitectónico 2D y exportación directa a PDF y Excel.',
    accent: 'lime',
    tags: ['React', 'TypeScript', 'Tailwind', 'Firebase', 'PDF / Excel'],
    repoShort: 'github.com/Jeysson16/dechy-inventario',
    liveUrl: 'dechy-inventario.vercel.app',
    slides: [
      {
        image: 'captures/dechy-1-calc-result.png',
        stepLabel: '01 · CÁLCULO EN TIEMPO REAL',
        headline: 'De medidas del ambiente a metrado exacto al instante',
        caption: '4.80m × 3.60m → 17.28 m², 53 baldosas, estructura T-Grid y costo estimado (S/ 558).',
        windowUrl: 'dechy-inventario.vercel.app/tienda/calculadora',
        motion: 'spin-left',
        focusX: 58,
        focusY: 42,
      },
      {
        image: 'captures/dechy-2-plano2d.png',
        stepLabel: '02 · PLANO ARQUITECTÓNICO 2D',
        headline: 'Generación visual automática de modulación y cortes',
        caption: 'Visualiza baldosas completas, cortes perimetrales, perfiles principales y puntos de suspensión.',
        windowUrl: 'dechy-inventario.vercel.app/tienda/calculadora#plano-2d',
        motion: 'slide-zoom',
        focusX: 48,
        focusY: 54,
      },
      {
        image: 'captures/dechy-3-materiales.png',
        stepLabel: '03 · COTIZACIÓN Y EXPORTACIÓN',
        headline: 'Desglose completo de materiales listo para obra',
        caption: 'Cantidades en cajas y unidades, precios unitarios y descarga en PDF / Excel con plano incluido.',
        windowUrl: 'dechy-inventario.vercel.app/tienda/calculadora#materiales',
        motion: 'spin-right',
        focusX: 52,
        focusY: 48,
      },
    ],
  },
  edusync: {
    id: 'edusync',
    eyebrow: 'PRODUCTO EDTECH · REACT + GEMINI AI',
    title: 'EduSync · Smart Classroom + IA',
    subtitle: 'Gestión universitaria unificada para estudiantes y docentes con tutor académico Gemini AI.',
    problem: 'Asistencia, entregas, horarios y tutoría fragmentados en múltiples plataformas difíciles de seguir.',
    solution: 'Portal dual (Estudiante + Docente) con analítica en vivo y asistente Gemini AI integrado en el aula.',
    accent: 'blue',
    tags: ['React', 'TypeScript', 'Gemini AI', 'Charts', 'UX'],
    repoShort: 'github.com/Jeysson16/edusync',
    liveUrl: 'edusync-ashen.vercel.app',
    slides: [
      {
        image: 'captures/edusync-2-student.png',
        stepLabel: '01 · PORTAL ESTUDIANTE',
        headline: 'Asistencia, horarios y avisos en un solo panel',
        caption: 'Seguimiento claro de asistencia (84%), entregas pendientes y agenda diaria de clases.',
        windowUrl: 'edusync-ashen.vercel.app/student',
        motion: 'spin-left',
        focusX: 54,
        focusY: 36,
      },
      {
        image: 'captures/edusync-3-ai.png',
        stepLabel: '02 · GEMINI AI STUDY ASSISTANT',
        headline: 'Tutor inteligente integrado para resolver dudas 24/7',
        caption: 'Prompts académicos guiados para algoritmos, normalización de bases de datos y principios SOLID.',
        windowUrl: 'edusync-ashen.vercel.app/student/assistant',
        motion: 'slide-zoom',
        focusX: 55,
        focusY: 48,
      },
      {
        image: 'captures/edusync-4-faculty.png',
        stepLabel: '03 · PORTAL DOCENTE & ANALÍTICA',
        headline: 'Métricas de rendimiento y tendencia de asistencia',
        caption: 'Panel para profesores con 120 alumnos, gráficos de notas, asistencia semanal y registro rápido.',
        windowUrl: 'edusync-ashen.vercel.app/faculty',
        motion: 'spin-right',
        focusX: 52,
        focusY: 45,
      },
    ],
  },
  'catalogo-jieda': {
    id: 'catalogo-jieda',
    eyebrow: 'COMERCIO DIGITAL · ASTRO + REACT + FIREBASE',
    title: 'Catálogos Jieda & DECHY',
    subtitle: 'Escaparate digital de materiales arquitectónicos conectado a stock real y cotización rápida.',
    problem: 'Clientes comerciales sin visibilidad de stock ni catálogo ordenado para cotizar acabados.',
    solution: 'Tienda ultrarrápida con Astro + React, 218 productos filtrables por categoría y carrito compartible.',
    accent: 'pink',
    tags: ['Astro', 'React', 'TypeScript', 'Firebase', 'E-commerce'],
    repoShort: 'github.com/Jeysson16/catalogo-astro',
    liveUrl: 'catalogo-dechy.vercel.app',
    slides: [
      {
        image: 'captures/jieda-1-hero.png',
        stepLabel: '01 · IDENTIDAD DE MARCA',
        headline: 'Escaparate visual enfocado en diseño e interiorismo',
        caption: 'Presentación clara de líneas de Wall Panels, Cielo Raso, Papel Tapiz y asesoría directa.',
        windowUrl: 'jieda-catalogo.vercel.app',
        motion: 'spin-left',
        focusX: 38,
        focusY: 46,
      },
      {
        image: 'captures/dechy-cat-1-hero.png',
        stepLabel: '02 · EXPERIENCIA MULTI-LÍNEA',
        headline: 'Catálogo dinámico adaptado por marca y temporada',
        caption: 'Carrusel de colecciones, búsqueda instantánea y modo claro/oscuro conectado a inventario.',
        windowUrl: 'catalogo-dechy.vercel.app',
        motion: 'pan-detail',
        focusX: 60,
        focusY: 48,
      },
      {
        image: 'captures/dechy-cat-2-productos.png',
        stepLabel: '03 · CATÁLOGO CON STOCK REAL',
        headline: '218 productos con filtros por categoría y disponibilidad',
        caption: 'Navegación ágil por Paredes, Pisos SPC, Luminarias, Cocinas y envío de pedido por WhatsApp/QR.',
        windowUrl: 'catalogo-dechy.vercel.app/#productos',
        motion: 'spin-right',
        focusX: 55,
        focusY: 50,
      },
    ],
  },
  vivegood: {
    id: 'vivegood',
    eyebrow: 'BIENESTAR + IA · FLUTTER + WEB + SUPABASE',
    title: 'ViveGood · Hábitos con IA',
    subtitle: 'Ecosistema móvil y web para construir hábitos saludables con recomendaciones inteligentes.',
    problem: 'Sostener rutinas diarias falla cuando las apps no ofrecen seguimiento claro ni guía personalizada.',
    solution: 'App Flutter offline-first con Clean Architecture, BLoC, calendario dinámico y asistente de IA.',
    accent: 'violet',
    tags: ['Flutter', 'Dart', 'BLoC', 'Supabase', 'Google AI'],
    repoShort: 'github.com/Jeysson16/vive-good-app',
    liveUrl: 'vivegood-app.vercel.app',
    slides: [
      {
        image: 'captures/vivegood-1-hero.png',
        stepLabel: '01 · EXPERIENCIA DE PRODUCTO',
        headline: 'Seguimiento diario de hábitos con progreso visual',
        caption: 'Landing oficial y vista móvil mostrando progreso diario, recordatorios y descarga directa.',
        windowUrl: 'vivegood-app.vercel.app',
        motion: 'spin-left',
        focusX: 68,
        focusY: 48,
      },
      {
        image: 'captures/vivegood-2-features.png',
        stepLabel: '02 · INTELIGENCIA Y MÉTRICAS',
        headline: 'Asistente IA, calendario dinámico y estadísticas',
        caption: 'Sugerencias personalizadas con Google Generative AI y métricas claras de constancia.',
        windowUrl: 'vivegood-app.vercel.app/#caracteristicas',
        motion: 'spin-right',
        focusX: 50,
        focusY: 48,
      },
      {
        image: 'captures/vivegood-1-hero.png',
        stepLabel: '03 · ARQUITECTURA ESCALABLE',
        headline: 'Clean Architecture + BLoC + Supabase offline-first',
        caption: 'Diseñada para responder al instante incluso sin conexión y sincronizar al reconectar.',
        windowUrl: 'github.com/Jeysson16/vive-good-app',
        motion: 'slide-zoom',
        focusX: 35,
        focusY: 45,
      },
    ],
  },
};

export interface MobileAppItem {
  id: string;
  name: string;
  eyebrow: string;
  headline: string;
  detail: string;
  image: string;
  videoFile?: string;
  stack: string[];
  accent: AccentKey;
  repoShort: string;
}

export const MOBILE_APPS: MobileAppItem[] = [
  {
    id: 'restoflow',
    name: "RestoFlow · D' Gilberth",
    eyebrow: 'OPERACIÓN DE RESTAURANTE',
    headline: 'Carta Sliver, pantalla de carga animada y carrito deslizable',
    detail: 'Logo giratorio con burbujas, banners promocionales, categorías Brasas/Parrillas/Criollos y carrito interactivo en Flutter + Firebase.',
    image: 'captures/restoflow-real-2-menu.png',
    videoFile: 'recordings/restoflow-real-live.mp4',
    stack: ['Flutter', 'Firebase', 'Sliver UI', 'Clean Architecture'],
    accent: 'orange',
    repoShort: 'github.com/Jeysson16/AppPedidosRestaurant',
  },
  {
    id: 'jeytracker',
    name: 'JeyTracker',
    eyebrow: 'PRODUCTIVIDAD OFFLINE-FIRST',
    headline: 'Enfoque diario, objetivos y ritmo semanal sin fricción',
    detail: 'Arquitectura por capas con BLoC y SQLite para organizar entregas y hábitos diarios.',
    image: 'captures/jeytracker.webp',
    stack: ['Flutter', 'BLoC', 'SQLite'],
    accent: 'lime',
    repoShort: 'github.com/Jeysson16/JeyTracker',
  },
  {
    id: 'trackerfit',
    name: 'TrackerFit · NutriApp IA',
    eyebrow: 'MULTI-DEPORTE + NUTRICIÓN 2026',
    headline: 'Calistenia + Karate Kumite, mesociclos y 1,081 alimentos INS',
    detail: 'Versión 2026 en vivo: rutinas activas, vista semanal combinada, NutriApp con macros y chat rápido Gemini IA.',
    image: 'captures/trackerfit-real-1-tracker.png',
    videoFile: 'recordings/trackerfit-real-live.mp4',
    stack: ['Flutter', 'Riverpod', 'Firebase', 'Gemini AI'],
    accent: 'pink',
    repoShort: 'github.com/Jeysson16/TrackerFit',
  },
];
