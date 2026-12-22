import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Film, Github, Image, Play, Sparkles } from 'lucide-react';

interface ShowcaseScreen {
  src: string;
  caption: string;
}

interface ShowcaseItem {
  id: string;
  label: string;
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
    title: 'GM Estilos · Catálogo tipo Blog en Laravel + Panel FilamentPHP 3',
    subtitle: 'Recorrido completo 2K (0:28): Portal y navegación renovados, catálogo filtrable tipo blog (/servicios), panel FilamentPHP 3 con RichEditor CMS y Wizard de pedidos PE.',
    duration: '0:28',
    stack: ['PHP', 'Laravel 10', 'FilamentPHP 3', 'Livewire', 'MySQL'],
    videoUrl: '/videos/gm-estilos.mp4',
    posterUrl: '/videos/gm-estilos-poster.png',
    repoUrl: 'https://github.com/Jeysson16/GManager',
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
    label: 'ViveGood + IA',
    title: 'ViveGood · Hábitos Saludables con IA (Completo)',
    subtitle: 'Recorrido completo (0:22) por la web oficial: Inicio, Acerca de, Características IA, Descarga APK y Contacto.',
    duration: '0:22',
    stack: ['Flutter', 'BLoC', 'Supabase', 'Google AI'],
    videoUrl: '/videos/vivegood.mp4',
    posterUrl: '/videos/vivegood-poster.png',
    repoUrl: 'https://github.com/Jeysson16/vive-good-app',
    liveUrl: 'https://vivegood-app.vercel.app',
    screens: [
      { src: '/images/showcases/vivegood-1-hero.png', caption: 'Sitio oficial de ViveGood con vista interactiva móvil y descarga APK' },
      { src: '/images/showcases/vivegood-2-features.png', caption: 'Asistente IA Inteligente, Calendario Dinámico y Estadísticas Avanzadas' },
    ],
  },
  {
    id: 'mobile-suite',
    label: 'Suite Mobile Flutter',
    title: "Apps Flutter Reales · D' Gilberth, JeyTracker & TrackerFit",
    subtitle: 'Presentación en 3D (0:20) de 3 aplicaciones móviles reales: pedidos de restaurante, productividad offline-first y rutinas híbridas.',
    duration: '0:20',
    stack: ['Flutter', 'Dart', 'Firebase', 'BLoC', 'SQLite'],
    videoUrl: '/videos/mobile-suite.mp4',
    posterUrl: '/videos/mobile-suite-poster.png',
    repoUrl: 'https://github.com/Jeysson16',
    screens: [
      { src: '/images/projects/restoflow.webp', caption: "RestoFlow · D' Gilberth — Carta digital y pedidos rápidos para restaurante" },
      { src: '/images/projects/jeytracker.webp', caption: 'JeyTracker — Enfoque diario, tareas completadas y ritmo semanal offline-first' },
      { src: '/images/projects/trackerfit.webp', caption: 'TrackerFit — Plan híbrido de entrenamiento, biblioteca e historial' },
    ],
  },
];

export const VideoShowcaseGallery = () => {
  const [selectedId, setSelectedId] = useState(showcaseItems[0].id);
  const [mode, setMode] = useState<'video' | 'screens'>('video');
  const [screenIdx, setScreenIdx] = useState(0);

  const active = showcaseItems.find((item) => item.id === selectedId) ?? showcaseItems[0];
  const currentScreen = active.screens[screenIdx % active.screens.length] ?? active.screens[0];

  const handleSelectProject = (id: string) => {
    setSelectedId(id);
    setScreenIdx(0);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
      <div className="overflow-hidden rounded-[1.8rem] border border-white/15 bg-[#101411] shadow-2xl shadow-black/40">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#141915] px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                mode === 'video'
                  ? 'bg-[#c6ff45] text-[#09100a]'
                  : 'border border-white/10 text-zinc-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <Film size={14} /> Video animado 3D (MP4)
            </button>
            <button
              type="button"
              onClick={() => setMode('screens')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                mode === 'screens'
                  ? 'bg-[#c6ff45] text-[#09100a]'
                  : 'border border-white/10 text-zinc-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <Image size={14} /> Pantallas reales ({active.screens.length})
            </button>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
            {active.duration} · Apps reales en producción
          </span>
        </div>

        <div className="relative aspect-video w-full bg-[#090c09]">
          {mode === 'video' ? (
            <video
              key={active.videoUrl}
              src={active.videoUrl}
              poster={active.posterUrl}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col bg-[#090c09]">
              <div className="relative flex-1 overflow-hidden">
                <img
                  src={currentScreen.src}
                  alt={currentScreen.caption}
                  className="h-full w-full object-contain bg-[#090c09]"
                />
                {active.screens.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => setScreenIdx((i) => (i - 1 + active.screens.length) % active.screens.length)}
                      aria-label="Pantalla anterior"
                      className="absolute left-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition hover:bg-[#c6ff45] hover:text-black"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setScreenIdx((i) => (i + 1) % active.screens.length)}
                      aria-label="Pantalla siguiente"
                      className="absolute right-3 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition hover:bg-[#c6ff45] hover:text-black"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#101411] px-4 py-2.5 text-xs text-zinc-300">
                <span className="truncate">{currentScreen.caption}</span>
                <span className="shrink-0 font-mono text-[#c6ff45]">
                  {(screenIdx % active.screens.length) + 1}/{active.screens.length}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#c6ff45]">{active.label}</p>
            <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.04em] text-white">{active.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">{active.subtitle}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            {active.liveUrl && (
              <a
                href={active.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c6ff45] px-4 py-2.5 text-xs font-bold text-[#09100a] transition hover:bg-white"
              >
                <ExternalLink size={14} /> Probar app real
              </a>
            )}
            <a
              href={active.videoUrl}
              download={`${active.id}-jeysson.mp4`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#c6ff45]/40 bg-[#c6ff45]/10 px-4 py-2.5 text-xs font-bold text-[#c6ff45] transition hover:bg-[#c6ff45] hover:text-[#09100a]"
            >
              <Download size={14} /> MP4
            </a>
            <a
              href={active.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition hover:border-white hover:bg-white/10"
            >
              <Github size={14} /> GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="mb-1 flex items-center justify-between px-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#c6ff45]">
            <Sparkles size={13} /> Videos de proyectos reales
          </p>
          <span className="text-xs text-zinc-500">{showcaseItems.length} videos</span>
        </div>
        <div className="flex max-h-[650px] flex-col gap-2.5 overflow-y-auto pr-1">
          {showcaseItems.map((item, idx) => {
            const isSelected = item.id === active.id;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectProject(item.id)}
                className={`group flex items-start gap-3.5 rounded-2xl border p-3.5 text-left transition ${
                  isSelected
                    ? 'border-[#c6ff45] bg-[#c6ff45]/10'
                    : 'border-white/10 bg-[#101311] hover:border-white/25 hover:bg-white/[0.04]'
                }`}
              >
                <span
                  className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition ${
                    isSelected
                      ? 'border-[#c6ff45] bg-[#c6ff45] text-[#09100a]'
                      : 'border-white/15 bg-black/30 text-white group-hover:border-[#c6ff45]'
                  }`}
                >
                  <Play size={13} className="translate-x-[1px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                      {num} · {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[#c6ff45]">{item.duration}</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">{item.stack.join(' · ')}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
