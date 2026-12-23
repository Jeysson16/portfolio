import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  ExternalLink,
  Film,
  Gauge,
  Github,
  Image as ImageIcon,
  LayoutGrid,
  LayoutList,
  Maximize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface ShowcaseScreen {
  src: string;
  caption: string;
}

type ShowcaseCategory = 'Todos' | 'Web & ERP' | 'IA & APIs' | 'Mobile';

interface ShowcaseItem {
  id: string;
  label: string;
  badge: string;
  category: Exclude<ShowcaseCategory, 'Todos'>;
  accent: string;
  title: string;
  subtitle: string;
  duration: string;
  stack: string[];
  videoUrl: string;
  posterUrl: string;
  repoUrl: string;
  liveUrl?: string;
  screens: ShowcaseScreen[];
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'showreel',
    label: 'Showreel Real 2026',
    badge: 'Showreel 2026',
    category: 'Web & ERP',
    accent: '#c6ff45',
    title: 'Showreel · Proyectos Reales en Producción',
    subtitle: 'Recorrido animado en 3D (30 s) por mis soluciones reales funcionando: DECHY ERP 2D, EduSync + IA, SICOM Angular, Catálogos y Suite Flutter.',
    duration: '0:30',
    stack: ['Angular', 'TypeScript', 'React', 'Astro', 'Flutter', 'Gemini AI'],
    videoUrl: '/videos/showreel.mp4',
    posterUrl: '/videos/showreel-poster.png',
    repoUrl: 'https://github.com/Jeysson16',
    screens: [
      { src: '/images/showcases/dechy-admin-dashboard.png', caption: 'DECHY · ERP administrativo con KPIs, SUNAT, envíos y Plano 2D' },
      { src: '/images/showcases/metalflow-3-mrp.png', caption: 'MetalFlow · Gemelo Digital Industrial y Planificación MRP' },
      { src: '/images/showcases/trackerfit-real-1-tracker.png', caption: 'TrackerFit · Tracker Multi-Deporte + NutriApp (1,081 alimentos INS Perú)' },
      { src: '/images/showcases/habitdial-1-astrolabe.png', caption: 'HabitDial · Astrolabio Circadiano 24h en React 19' },
    ],
  },
  {
    id: 'dechy',
    label: 'DECHY · ERP Completo',
    badge: 'ERP + Plano 2D',
    category: 'Web & ERP',
    accent: '#a3e635',
    title: 'DECHY · Inventario, SUNAT, Envíos y Calculadora 2D',
    subtitle: 'Recorrido completo (0:34): Panel Admin, Sucursales, Inventario con fotos, Ventas POS, SUNAT Producción, Contenedores China→Trujillo y Plano 2D.',
    duration: '0:34',
    stack: ['React', 'TypeScript', 'Firebase', 'SUNAT', 'Leaflet'],
    videoUrl: '/videos/dechy.mp4',
    posterUrl: '/videos/dechy-poster.png',
    repoUrl: 'https://github.com/Jeysson16/dechy-inventario',
    liveUrl: 'https://dechy-inventario.vercel.app/tienda/calculadora',
    screens: [
      { src: '/images/showcases/dechy-admin-dashboard.png', caption: 'Panel Principal con KPIs financieros, 326 cajas en stock y actividad reciente' },
      { src: '/images/showcases/dechy-admin-inventory.png', caption: 'Inventario General con fotos de producto, SKUs, cajas y precios mayoristas' },
      { src: '/images/showcases/dechy-admin-sunat.png', caption: 'Bandeja SUNAT Producción con RUC configurado, facturas, boletas y XML' },
      { src: '/images/showcases/dechy-admin-shipping.png', caption: 'Logística internacional China → Trujillo con mapa marítimo interactivo' },
      { src: '/images/showcases/dechy-2-plano2d.png', caption: 'Plano 2D automático con modulación 6×8, cortes y puntos de suspensión' },
      { src: '/images/showcases/dechy-3-materiales.png', caption: 'Tabla detallada de materiales en cajas/unidades lista para PDF/Excel' },
    ],
  },
  {
    id: 'metalflow',
    label: 'MetalFlow · Gemelo Digital',
    badge: 'Digital Twin',
    category: 'Web & ERP',
    accent: '#38bdf8',
    title: 'MetalFlow · Control de Planta, MRP y Simulación Industrial',
    subtitle: 'Recorrido completo (0:30): Órdenes CECO, Planificación MRP con stock de seguridad, solicitudes de compra por fase, indicadores y simulación.',
    duration: '0:30',
    stack: ['React', 'Supabase', 'MRP', 'Digital Twin', 'ExcelJS'],
    videoUrl: '/videos/metalflow.mp4',
    posterUrl: '/videos/metalflow-poster.png',
    repoUrl: 'https://github.com/Jeysson16',
    screens: [
      { src: '/images/showcases/metalflow-1-overview.png', caption: 'Inicio · Situación operativa de planta, 11 órdenes CECO y 34 materiales' },
      { src: '/images/showcases/metalflow-3-mrp.png', caption: 'Planificación MRP · Stock físico, reposición, stock de seguridad y compra sugerida' },
      { src: '/images/showcases/metalflow-4-compras.png', caption: 'Solicitudes y compras sincronizadas a la próxima fase de cada CECO' },
      { src: '/images/showcases/metalflow-5-simulacion.png', caption: 'Simulación de escenarios industriales sin alterar datos de producción' },
    ],
  },
  {
    id: 'trackerfit-nutricion',
    label: 'TrackerFit · NutriApp',
    badge: 'Flutter + IA',
    category: 'Mobile',
    accent: '#34d399',
    title: 'TrackerFit · Tracker Multi-Deporte & NutriApp IA',
    subtitle: 'Recorrido real en vivo (0:24): Calistenia + Karate Kumite, rutinas activas, NutriApp (energía, macros, agua), 1,081 alimentos INS Perú y Chat rápido Gemini IA.',
    duration: '0:24',
    stack: ['Flutter', 'Riverpod', 'Firebase', 'Gemini AI', 'INS Perú'],
    videoUrl: '/videos/trackerfit-nutricion.mp4',
    posterUrl: '/videos/trackerfit-nutricion-poster.png',
    repoUrl: 'https://github.com/Jeysson16/TrackerFit',
    screens: [
      { src: '/images/showcases/trackerfit-real-1-tracker.png', caption: 'Tracker · Panel multi-deporte (Calistenia + Karate), mesociclos y progreso' },
      { src: '/images/showcases/trackerfit-real-2-semana.png', caption: 'Vista semanal combinada y distribución de fases por deporte' },
      { src: '/images/showcases/trackerfit-real-3-sesion.png', caption: 'Sesión activa de entrenamiento con ejercicios programados' },
      { src: '/images/showcases/trackerfit-real-4-nutriapp.png', caption: 'NutriApp · Energía del día, proteína/carbs/grasas, agua y Consultor IA' },
      { src: '/images/showcases/trackerfit-real-5-logger.png', caption: 'Buscador de 1,081 alimentos peruanos INS (palta, quinua, papaya, arroz)' },
      { src: '/images/showcases/trackerfit-real-6-aichat.png', caption: 'Chat rápido IA · Macros, recetas rápidas y salud digestiva' },
    ],
  },
  {
    id: 'fitness-apis',
    label: 'APIs Ejercicios + Alimentos',
    badge: 'APIs + Vision',
    category: 'IA & APIs',
    accent: '#fb923c',
    title: 'API Exercises (1,324) + Alimentos INS (1,081) + Gemini Vision',
    subtitle: 'Recorrido real (0:23): Servicio desplegado con 1,324 ejercicios (fotos y GIFs), Tablas Peruanas INS (1,081 alimentos) y backend FastAPI + Gemini.',
    duration: '0:23',
    stack: ['Node.js', 'Python', 'FastAPI', 'Gemini Vision', 'Vercel'],
    videoUrl: '/videos/fitness-apis.mp4',
    posterUrl: '/videos/fitness-apis-poster.png',
    repoUrl: 'https://github.com/Jeysson16/api-exercises',
    liveUrl: 'https://api-exercises-silk.vercel.app',
    screens: [
      { src: '/images/showcases/api-exercises-1-catalogo.png', caption: 'API Exercises Live · 1,324 ejercicios filtrables con fotos anatómicas y GIFs' },
      { src: '/images/showcases/api-exercises-2-piernas.png', caption: 'Consulta en vivo por grupo muscular (Piernas, Glúteos, Espalda, Pecho)' },
      { src: '/images/showcases/api-alimentos-1-ins.png', caption: 'Tablas Peruanas INS · 1,081 alimentos con kcal, proteína, carbs y grasas' },
      { src: '/images/showcases/api-alimentos-2-gemini.png', caption: 'AI NutriVision (FastAPI + Gemini 1.5 Flash) · Respuesta JSON estructurada' },
    ],
  },
  {
    id: 'gm-estilos',
    label: 'GM Estilos · FilamentPHP CMS',
    badge: 'Laravel + Filament',
    category: 'Web & ERP',
    accent: '#f59e0b',
    title: 'GM Estilos · Catálogo tipo Blog en Laravel + Panel FilamentPHP 3',
    subtitle: 'Recorrido completo 2K (0:28): Portal y navegación renovados, catálogo filtrable tipo blog (/servicios), panel FilamentPHP 3 con RichEditor CMS y Wizard de pedidos PE.',
    duration: '0:28',
    stack: ['PHP', 'Laravel 10', 'FilamentPHP 3', 'Livewire', 'MySQL'],
    videoUrl: '/videos/gm-estilos.mp4',
    posterUrl: '/videos/gm-estilos-poster.png',
    repoUrl: 'https://github.com/Jeysson16/GManager',
    liveUrl: 'https://gm-estilos-2026.azurewebsites.net',
    screens: [
      { src: '/images/showcases/gm-estilos-3-filament-panel.png', caption: 'FilamentPHP 3 real (Modo Oscuro) · Escritorio, métricas y gráficos de Materiales y Órdenes' },
      { src: '/images/showcases/gm-estilos-3b-filament-light.png', caption: 'FilamentPHP 3 real (Modo Claro) · Cambio de tema nativo y widgets en vivo' },
      { src: '/images/showcases/gm-estilos-4-filament-cms.png', caption: 'FilamentPHP CMS · Editor RichEditor real para publicar servicios al catálogo' },
      { src: '/images/showcases/gm-estilos-5-materiales.png', caption: 'Inventario · Materiales con ColorColumn, unidad de medida y stock' },
      { src: '/images/showcases/gm-estilos-5-pedidos.png', caption: 'Pedidos PE-xxxxxx · Seguimiento por estado, Wizard y exportación Excel (.xlsx)' },
      { src: '/images/showcases/gm-estilos-1-portal.png', caption: 'Portal público renovado de GM Estilos · Servicios especializados para tu calzado' },
      { src: '/images/showcases/gm-estilos-2-blog.png', caption: 'Catálogo tipo blog en Laravel con búsqueda y 6 especialidades filtrables' },
    ],
  },
  {
    id: 'habitdial',
    label: 'HabitDial · Astrolabio 24h',
    badge: 'React 19 Radial',
    category: 'Mobile',
    accent: '#a782ff',
    title: 'HabitDial · Astrolabio Circadiano de Hábitos y Energía',
    subtitle: 'Recorrido real (0:24): Reloj radial interactivo 24h, cronotipos biológicos, alertas de pico de energía, agenda, entrenamiento y diario por voz.',
    duration: '0:24',
    stack: ['React 19', 'TypeScript', 'Framer Motion', 'Capacitor'],
    videoUrl: '/videos/habitdial.mp4',
    posterUrl: '/videos/habitdial-poster.png',
    repoUrl: 'https://github.com/Jeysson16/HabitDial',
    screens: [
      { src: '/images/showcases/habitdial-1-astrolabe.png', caption: 'Astrolabio Circadiano 24h con alineación automática por cronotipo' },
      { src: '/images/showcases/habitdial-2-agenda.png', caption: 'Agenda del día sincronizada con arcos editables' },
      { src: '/images/showcases/habitdial-3-workout.png', caption: 'Registro de entrenamiento con series, cargas y volumen total (3,440 kg)' },
      { src: '/images/showcases/habitdial-4-journal.png', caption: 'Diario & Notas con dictado inteligente por voz' },
    ],
  },
  {
    id: 'catalogo-jieda',
    label: 'DECHY & JIEDA · Catálogos',
    badge: 'E-Commerce',
    category: 'Web & ERP',
    accent: '#f472b6',
    title: 'Catálogos Comerciales DECHY & JIEDA (218 Productos)',
    subtitle: 'Recorrido completo (0:35): Portadas Jieda y DECHY, Nosotros, Muestras gratis, 218 productos con fotos y precios reales y carrito WhatsApp.',
    duration: '0:35',
    stack: ['Astro', 'React', 'Firebase', 'E-commerce'],
    videoUrl: '/videos/catalogo-jieda.mp4',
    posterUrl: '/videos/catalogo-jieda-poster.png',
    repoUrl: 'https://github.com/Jeysson16/catalogo-dechy',
    liveUrl: 'https://catalogo-dechy.vercel.app',
    screens: [
      { src: '/images/showcases/jieda-1-hero.png', caption: 'Portada comercial JIEDA · Materiales que inspiran diseño' },
      { src: '/images/showcases/dechy-cat-1-hero.png', caption: 'Escaparate DECHY con líneas de producto y buscador instantáneo' },
      { src: '/images/showcases/dechy-cat-2-productos.png', caption: 'Grilla real de 218 productos con fotos, categorías y precios en soles' },
    ],
  },
  {
    id: 'edusync',
    label: 'EduSync · Completo + IA',
    badge: 'EdTech + IA',
    category: 'IA & APIs',
    accent: '#60a5fa',
    title: 'EduSync · Smart Classroom & Tutor Gemini AI',
    subtitle: 'Recorrido integral (0:43): Landing, Student Portal (Dashboard, Asistencia, Tareas, Apuntes, Exámenes, Avisos, Gemini AI) y Faculty Portal completo.',
    duration: '0:43',
    stack: ['React', 'TypeScript', 'Gemini AI', 'Analytics'],
    videoUrl: '/videos/edusync.mp4',
    posterUrl: '/videos/edusync-poster.png',
    repoUrl: 'https://github.com/Jeysson16/edusync',
    liveUrl: 'https://edusync-ashen.vercel.app',
    screens: [
      { src: '/images/showcases/edusync-2-student.png', caption: 'Student Portal real: asistencia (84%), tareas pendientes y horario diario' },
      { src: '/images/showcases/edusync-3-ai.png', caption: 'AI Study Assistant integrado con Gemini AI y prompts académicos' },
      { src: '/images/showcases/edusync-4-faculty.png', caption: 'Faculty Portal real: 120 estudiantes, promedio de notas y tendencia semanal' },
    ],
  },
  {
    id: 'sicom',
    label: 'SICOM · Angular Chat',
    badge: 'Angular 19',
    category: 'Web & ERP',
    accent: '#e879f9',
    title: 'SICOM · Mensajería Corporativa Angular 19 + SignalR',
    subtitle: 'Recorrido completo (0:25): Login corporativo, Chat Angular 19 en vivo, 3 canales, traducción integrada, nuevo chat y módulo Admin.',
    duration: '0:25',
    stack: ['Angular', 'TypeScript', '.NET', 'SignalR', 'JWT'],
    videoUrl: '/videos/sicom.mp4',
    posterUrl: '/videos/sicom-poster.png',
    repoUrl: 'https://github.com/Jeysson16/chat-frontend',
    liveUrl: 'https://chat-frontend-rose-theta.vercel.app',
    screens: [
      { src: '/images/showcases/sicom-2-chat-real.png', caption: 'Chat corporativo real en Angular 19 con canales por equipo' },
      { src: '/images/projects/enterprise-chat.webp', caption: 'Acceso corporativo SICOM Modular con autenticación segura' },
    ],
  },
  {
    id: 'emprende-esperanza',
    label: 'EmprendeEsperanza · Mapa',
    badge: 'Geo Marketplace',
    category: 'Mobile',
    accent: '#2dd4bf',
    title: 'EmprendeEsperanza · Marketplace Geolocalizado',
    subtitle: 'Recorrido real (0:22): Acceso invitado, mapa Leaflet interactivo de La Esperanza con rubros comerciales y vista multiplataforma Expo Web.',
    duration: '0:22',
    stack: ['React Native', 'Expo Web', 'TypeScript', 'Leaflet'],
    videoUrl: '/videos/emprende-esperanza.mp4',
    posterUrl: '/videos/emprende-esperanza-poster.png',
    repoUrl: 'https://github.com/Jeysson16/EmprendeEsperanza',
    liveUrl: 'https://emprende-esperanza.vercel.app',
    screens: [
      { src: '/images/showcases/emprende-1-landing.png', caption: 'Portada de EmprendeEsperanza con acceso instantáneo como invitado' },
      { src: '/images/showcases/emprende-2-mapa.png', caption: 'Mapa interactivo Leaflet con bodegas, panaderías y negocios locales' },
    ],
  },
  {
    id: 'vivegood',
    label: 'ViveGood · App Flutter + IA',
    badge: 'Flutter + IA',
    category: 'IA & APIs',
    accent: '#4ade80',
    title: 'ViveGood · App Real de Hábitos Saludables con IA',
    subtitle: 'Recorrido en vivo por la app Flutter (0:22): Dashboard diario por categorías, Calendario dinámico con horarios, Asistente IA por voz/chat y Onboarding.',
    duration: '0:22',
    stack: ['Flutter', 'BLoC', 'Supabase', 'Hive', 'Gemini AI'],
    videoUrl: '/videos/vivegood.mp4',
    posterUrl: '/videos/vivegood-poster.png',
    repoUrl: 'https://github.com/Jeysson16/vive-good',
    liveUrl: 'https://vivegood-app.vercel.app',
    screens: [
      { src: '/images/showcases/vivegood-real-1-dashboard.png', caption: 'Dashboard diario real · Registro de hábitos por categoría (Alimentación, Mente, Actividad)' },
      { src: '/images/showcases/vivegood-real-3-calendar.png', caption: 'Calendario dinámico · Horario de hoy con eventos, recordatorios y estado' },
      { src: '/images/showcases/vivegood-real-4-assistant.png', caption: 'Asistente IA ViveGood · Interfaz de voz y chat con sugerencias personalizadas' },
      { src: '/images/showcases/vivegood-real-5-onboarding.png', caption: 'Onboarding ilustrado · Bienvenida y gestión del bienestar' },
    ],
  },
  {
    id: 'mobile-suite',
    label: 'Suite Mobile Flutter',
    badge: 'Flutter 2026',
    category: 'Mobile',
    accent: '#818cf8',
    title: "Apps Flutter Reales · D' Gilberth, JeyTracker & TrackerFit 2026",
    subtitle: "Presentación 2K en vivo (0:21): D' Gilberth con carga animada y carta Sliver, JeyTracker offline-first y la versión 2026 de TrackerFit Multi-Deporte + NutriApp.",
    duration: '0:21',
    stack: ['Flutter', 'Dart', 'Firebase', 'BLoC', 'Riverpod'],
    videoUrl: '/videos/mobile-suite.mp4',
    posterUrl: '/videos/mobile-suite-poster.png',
    repoUrl: 'https://github.com/Jeysson16',
    screens: [
      { src: '/images/showcases/restoflow-real-1-loading.png', caption: "D' Gilberth · Pantalla de carga animada con logo giratorio y burbujas flotantes" },
      { src: '/images/showcases/restoflow-real-2-menu.png', caption: "D' Gilberth · Carta real con banners, sucursales, Brasas y carrito deslizable" },
      { src: '/images/showcases/restoflow-real-3-parrillas.png', caption: "D' Gilberth · Navegación Sliver por Parrillas, promociones y precios reales" },
      { src: '/images/projects/jeytracker.webp', caption: 'JeyTracker — Enfoque diario, tareas completadas y ritmo semanal offline-first' },
      { src: '/images/showcases/trackerfit-real-1-tracker.png', caption: 'TrackerFit 2026 · Panel multi-deporte (Calistenia + Karate), mesociclos y rutinas activas' },
      { src: '/images/showcases/trackerfit-real-4-nutriapp.png', caption: 'TrackerFit 2026 · NutriApp con energía diaria, macros, agua y Consultor IA' },
    ],
  },
];

const CATEGORIES: ShowcaseCategory[] = ['Todos', 'Web & ERP', 'IA & APIs', 'Mobile'];
const PLAYBACK_RATES = [1, 1.25, 1.5, 2];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const VideoShowcaseGallery = () => {
  const [selectedId, setSelectedId] = useState(showcaseItems[0].id);
  const [category, setCategory] = useState<ShowcaseCategory>('Todos');
  const [deckLayout, setDeckLayout] = useState<'strip' | 'grid'>('strip');
  const [mode, setMode] = useState<'video' | 'screens'>('video');
  const [screenIdx, setScreenIdx] = useState(0);
  const [screenDirection, setScreenDirection] = useState(1);

  // Custom video player state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [isHoveringStage, setIsHoveringStage] = useState(false);
  const [hoverTime, setHoverTime] = useState<{ x: number; time: number } | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [pendingAutoplay, setPendingAutoplay] = useState(false);

  const reduced = useReducedMotion();

  const filteredItems = useMemo(() => {
    if (category === 'Todos') return showcaseItems;
    return showcaseItems.filter((item) => item.category === category);
  }, [category]);

  const active = useMemo(
    () => showcaseItems.find((item) => item.id === selectedId) ?? showcaseItems[0],
    [selectedId],
  );

  const activeGlobalIndex = showcaseItems.findIndex((item) => item.id === active.id);
  const activeFilteredIndex = filteredItems.findIndex((item) => item.id === active.id);
  const currentScreen = active.screens[screenIdx % active.screens.length] ?? active.screens[0];

  const selectProject = useCallback((id: string, autoplay = false) => {
    setSelectedId(id);
    setScreenIdx(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setPendingAutoplay(autoplay);
  }, []);

  const stepReel = useCallback(
    (delta: number, autoplay = false) => {
      const list = filteredItems.length > 0 ? filteredItems : showcaseItems;
      const idx = list.findIndex((item) => item.id === active.id);
      const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
      selectProject(list[nextIdx].id, autoplay);
    },
    [active.id, filteredItems, selectProject],
  );

  const moveScreen = useCallback(
    (delta: number) => {
      setScreenDirection(delta);
      setScreenIdx((i) => (i + delta + active.screens.length) % active.screens.length);
    },
    [active.screens.length],
  );

  // Sync playback rate & mute when video mounts or changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = playbackRate;
    video.muted = isMuted;
    if (pendingAutoplay && mode === 'video') {
      const playPromise = video.play();
      if (playPromise) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
      setPendingAutoplay(false);
    }
  }, [active.videoUrl, isMuted, mode, pendingAutoplay, playbackRate]);

  // Reset playing state when switching to screens mode
  useEffect(() => {
    if (mode === 'screens') {
      videoRef.current?.pause();
      setIsPlaying(false);
    }
  }, [mode]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (mode === 'screens' && active.screens.length > 1) {
        if (event.key === 'ArrowLeft') moveScreen(-1);
        if (event.key === 'ArrowRight') moveScreen(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxOpen, mode, active.screens.length, moveScreen]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((m) => {
      const next = !m;
      if (videoRef.current) videoRef.current.muted = next;
      return next;
    });
  }, []);

  const cycleRate = useCallback(() => {
    setPlaybackRate((prev) => {
      const next = PLAYBACK_RATES[(PLAYBACK_RATES.indexOf(prev) + 1) % PLAYBACK_RATES.length];
      if (videoRef.current) videoRef.current.playbackRate = next;
      return next;
    });
  }, []);

  const handleSeek = (event: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
    setCurrentTime(ratio * duration);
  };

  const handleScrubHover = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!duration) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    setHoverTime({ x: ratio * 100, time: ratio * duration });
  };

  const toggleFullscreen = async () => {
    const target = stageRef.current;
    if (!target) return;
    try {
      if (!document.fullscreenElement) {
        await target.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      setLightboxOpen(true);
    }
  };

  const scrollStrip = (dir: number) => {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const showControls = !isPlaying || isHoveringStage;

  return (
    <div className="cinema-showcase" style={{ '--reel-accent': active.accent } as React.CSSProperties}>
      {/* Main Studio Cinema Stage */}
      <div className="cinema-stage-shell">
        <div className="cinema-ambient-glow" aria-hidden="true" />

        {/* Top Studio Telemetry & Mode Bar */}
        <div className="cinema-topbar">
          <div className="cinema-topbar-left">
            <span className={`cinema-rec-pill ${isPlaying ? 'is-live' : ''}`}>
              <span className="cinema-rec-dot" />
              {String(activeGlobalIndex + 1).padStart(2, '0')} / {String(showcaseItems.length).padStart(2, '0')}
            </span>
            <span className="cinema-badge-pill">{active.badge}</span>
            <div className="cinema-mode-tabs" role="tablist" aria-label="Modo de visualización">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'video'}
                onClick={() => setMode('video')}
                className={mode === 'video' ? 'is-active' : ''}
              >
                <Film size={14} />
                <span>Video 2K</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'screens'}
                onClick={() => setMode('screens')}
                className={mode === 'screens' ? 'is-active' : ''}
              >
                <ImageIcon size={14} />
                <span>Pantallas ({active.screens.length})</span>
              </button>
            </div>
          </div>

          <div className="cinema-topbar-right">
            {mode === 'video' && (
              <button
                type="button"
                onClick={() => setAutoAdvance((v) => !v)}
                className={`cinema-util-btn ${autoAdvance ? 'is-on' : ''}`}
                title="Reproducir automáticamente el siguiente demo al finalizar"
              >
                <Sparkles size={13} />
                <span>Auto-next</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => (mode === 'video' ? toggleFullscreen() : setLightboxOpen(true))}
              className="cinema-util-btn"
              title="Abrir en pantalla completa"
            >
              <Expand size={13} />
              <span>Modo cine</span>
            </button>
          </div>
        </div>

        {/* Interactive Viewport */}
        <div
          ref={stageRef}
          className="cinema-viewport"
          onMouseEnter={() => setIsHoveringStage(true)}
          onMouseLeave={() => {
            setIsHoveringStage(false);
            setHoverTime(null);
          }}
        >
          {mode === 'video' ? (
            <>
              <video
                ref={videoRef}
                key={active.videoUrl}
                src={active.videoUrl}
                poster={active.posterUrl}
                playsInline
                preload="metadata"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onLoadedMetadata={(e) => {
                  const vid = e.currentTarget;
                  setDuration(vid.duration || 0);
                  vid.playbackRate = playbackRate;
                  vid.muted = isMuted;
                }}
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                onEnded={() => {
                  setIsPlaying(false);
                  if (autoAdvance) stepReel(1, true);
                }}
                className="cinema-video"
              />

              {/* Center Play Overlay when Paused */}
              <AnimatePresence>
                {!isPlaying && (
                  <motion.button
                    type="button"
                    aria-label={`Reproducir ${active.title}`}
                    onClick={togglePlay}
                    initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 1.06 }}
                    transition={{ duration: 0.22 }}
                    className="cinema-play-overlay"
                  >
                    <span className="cinema-play-ring">
                      <Play size={30} className="translate-x-[2px]" fill="currentColor" />
                    </span>
                    <span className="cinema-play-hint">
                      Reproducir demo · {active.duration}
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>

              {/* Top-Right Resolution Telemetry */}
              <div className={`cinema-stage-chip ${showControls ? 'is-visible' : ''}`}>
                <span>2K QHD</span>
                <span>·</span>
                <span>{playbackRate}x</span>
              </div>

              {/* Floating Glass Control Dock */}
              <div className={`cinema-controls-dock ${showControls ? 'is-visible' : ''}`}>
                {/* Interactive Scrubber */}
                <div
                  className="cinema-scrubber"
                  role="slider"
                  aria-label="Línea de tiempo del video"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onClick={handleSeek}
                  onMouseMove={handleScrubHover}
                  onMouseLeave={() => setHoverTime(null)}
                >
                  {hoverTime && (
                    <span className="cinema-scrubber-tooltip" style={{ left: `${hoverTime.x}%` }}>
                      {formatTime(hoverTime.time)}
                    </span>
                  )}
                  <div className="cinema-scrubber-track">
                    <div className="cinema-scrubber-fill" style={{ width: `${progress}%` }} />
                    <div className="cinema-scrubber-thumb" style={{ left: `${progress}%` }} />
                  </div>
                </div>

                {/* Controls Row */}
                <div className="cinema-controls-row">
                  <div className="cinema-controls-group">
                    <button
                      type="button"
                      onClick={() => stepReel(-1, isPlaying)}
                      className="cinema-icon-btn"
                      aria-label="Demo anterior"
                      title="Demo anterior"
                    >
                      <SkipBack size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="cinema-icon-btn cinema-icon-btn--primary"
                      aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                    >
                      {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} className="translate-x-[1px]" fill="currentColor" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => stepReel(1, isPlaying)}
                      className="cinema-icon-btn"
                      aria-label="Siguiente demo"
                      title="Siguiente demo"
                    >
                      <SkipForward size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="cinema-icon-btn"
                      aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                    <span className="cinema-timecode">
                      {formatTime(currentTime)} <span>/</span> {duration > 0 ? formatTime(duration) : active.duration}
                    </span>
                  </div>

                  <div className="cinema-controls-group">
                    <button
                      type="button"
                      onClick={cycleRate}
                      className="cinema-rate-btn"
                      title="Cambiar velocidad de reproducción"
                    >
                      <Gauge size={13} />
                      <span>{playbackRate}x</span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      className="cinema-icon-btn"
                      aria-label="Pantalla completa"
                      title="Pantalla completa"
                    >
                      <Maximize2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="cinema-screens-stage">
              <div className="cinema-screens-canvas">
                <AnimatePresence mode="wait" initial={false} custom={screenDirection}>
                  <motion.img
                    key={currentScreen.src}
                    src={currentScreen.src}
                    alt={currentScreen.caption}
                    custom={screenDirection}
                    initial={reduced ? false : { opacity: 0, x: screenDirection * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduced ? undefined : { opacity: 0, x: screenDirection * -24 }}
                    transition={{ duration: 0.24 }}
                    onClick={() => setLightboxOpen(true)}
                    className="cinema-screen-img"
                  />
                </AnimatePresence>

                {active.screens.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => moveScreen(-1)}
                      aria-label="Pantalla anterior"
                      className="cinema-nav-arrow cinema-nav-arrow--left"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveScreen(1)}
                      aria-label="Pantalla siguiente"
                      className="cinema-nav-arrow cinema-nav-arrow--right"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Ampliar pantalla"
                  className="cinema-zoom-btn"
                >
                  <Expand size={16} />
                </button>
              </div>

              {/* Screen Caption & Mini Thumbnails */}
              <div className="cinema-screens-footer">
                <div className="min-w-0">
                  <span className="mono-label">
                    Captura {(screenIdx % active.screens.length) + 1} de {active.screens.length}
                  </span>
                  <p className="mt-0.5 truncate text-sm font-medium text-white">{currentScreen.caption}</p>
                </div>
                {active.screens.length > 1 && (
                  <div className="cinema-screen-thumbs">
                    {active.screens.map((scr, idx) => (
                      <button
                        key={scr.src}
                        type="button"
                        onClick={() => {
                          setScreenDirection(idx >= screenIdx ? 1 : -1);
                          setScreenIdx(idx);
                        }}
                        className={idx === screenIdx % active.screens.length ? 'is-selected' : ''}
                        aria-label={`Ver captura ${idx + 1}`}
                      >
                        <img src={scr.src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Active Project Metadata & Action Bar */}
        <div className="cinema-info-bar">
          <div className="cinema-info-copy">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">{active.label}</span>
              <span className="text-xs text-zinc-500">·</span>
              <span className="mono-label">{active.category}</span>
            </div>
            <h3>{active.title}</h3>
            <p>{active.subtitle}</p>
            <div className="tag-list mt-3">
              {active.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="cinema-info-actions">
            {active.liveUrl && (
              <a href={active.liveUrl} target="_blank" rel="noreferrer" className="cinema-cta-primary">
                <ExternalLink size={15} />
                <span>Probar app en vivo</span>
              </a>
            )}
            <a href={active.repoUrl} target="_blank" rel="noreferrer" className="cinema-cta-secondary">
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a
              href={active.videoUrl}
              download={`${active.id}-jeysson.mp4`}
              className="cinema-cta-ghost"
              title="Descargar video MP4"
            >
              <Download size={15} />
              <span>MP4</span>
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Visual Reel Deck */}
      <div className="cinema-deck-wrap">
        <div className="cinema-deck-header">
          <div className="filter-list" role="tablist" aria-label="Filtrar demos por categoría">
            {CATEGORIES.map((cat) => {
              const count = cat === 'Todos' ? showcaseItems.length : showcaseItems.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`filter-chip ${category === cat ? 'active' : ''}`}
                >
                  {cat} <span className="opacity-65">({count})</span>
                </button>
              );
            })}
          </div>

          <div className="cinema-deck-tools">
            {deckLayout === 'strip' && (
              <div className="featured-controls">
                <button type="button" onClick={() => scrollStrip(-1)} aria-label="Desplazar demos a la izquierda">
                  <ChevronLeft size={17} />
                </button>
                <button type="button" onClick={() => scrollStrip(1)} aria-label="Desplazar demos a la derecha">
                  <ChevronRight size={17} />
                </button>
              </div>
            )}
            <div className="view-switch" role="group" aria-label="Diseño del selector de demos">
              <button
                type="button"
                aria-pressed={deckLayout === 'strip'}
                onClick={() => setDeckLayout('strip')}
                title="Vista carrusel horizontal"
              >
                <LayoutList size={16} />
              </button>
              <button
                type="button"
                aria-pressed={deckLayout === 'grid'}
                onClick={() => setDeckLayout('grid')}
                title="Vista grilla completa"
              >
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={stripRef}
          className={deckLayout === 'strip' ? 'cinema-reel-strip' : 'cinema-reel-grid'}
        >
          {filteredItems.map((item) => {
            const isSelected = item.id === active.id;
            const globalNum = String(showcaseItems.findIndex((x) => x.id === item.id) + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectProject(item.id, mode === 'video')}
                className={`cinema-reel-card ${isSelected ? 'is-selected' : ''}`}
                style={{ '--card-accent': item.accent } as React.CSSProperties}
              >
                <div className="cinema-reel-thumb">
                  <img src={item.posterUrl} alt={item.title} loading="lazy" />
                  <div className="cinema-reel-thumb-scrim" />

                  <span className="cinema-reel-num">{globalNum}</span>
                  <span className="cinema-reel-dur">{item.duration}</span>

                  <span className="cinema-reel-play-badge" aria-hidden="true">
                    {isSelected && isPlaying ? (
                      <span className="cinema-eq">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      <Play size={16} className="translate-x-[1px]" fill="currentColor" />
                    )}
                  </span>
                </div>

                <div className="cinema-reel-meta">
                  <div className="flex items-center justify-between gap-2">
                    <span className="cinema-reel-badge">{item.badge}</span>
                    {isSelected && (
                      <span className="cinema-reel-status">
                        {isPlaying ? 'En vivo' : 'Activo'}
                      </span>
                    )}
                  </div>
                  <p className="cinema-reel-title">{item.title}</p>
                  <p className="cinema-reel-stack">{item.stack.slice(0, 3).join(' · ')}</p>
                </div>
              </button>
            );
          })}
        </div>

        {activeFilteredIndex === -1 && (
          <p className="mt-3 text-xs text-zinc-500">
            Mostrando categoría <strong className="text-zinc-300">{category}</strong> · Actualmente reproduciendo{' '}
            <strong className="text-[#c6ff45]">{active.label}</strong>.
          </p>
        )}
      </div>

      {/* High-Res Screen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && mode === 'screens' && (
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            className="cinema-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={currentScreen.caption}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxOpen(false);
            }}
          >
            <div className="cinema-lightbox-inner">
              <div className="cinema-lightbox-head">
                <div>
                  <span className="mono-label">
                    {active.label} · {(screenIdx % active.screens.length) + 1} / {active.screens.length}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-white">{currentScreen.caption}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Cerrar vista ampliada"
                  className="cinema-icon-btn"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="cinema-lightbox-stage">
                <img src={currentScreen.src} alt={currentScreen.caption} />
                {active.screens.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => moveScreen(-1)}
                      aria-label="Captura anterior"
                      className="cinema-nav-arrow cinema-nav-arrow--left"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveScreen(1)}
                      aria-label="Captura siguiente"
                      className="cinema-nav-arrow cinema-nav-arrow--right"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
