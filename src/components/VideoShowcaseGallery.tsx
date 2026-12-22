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
    subtitle: 'Recorrido animado en 3D (30 s) por mis soluciones reales funcionando: DECHY 2D, EduSync + IA, Catálogos, ViveGood y Suite Flutter.',
    duration: '0:30',
    stack: ['Angular', 'TypeScript', 'React', 'Astro', 'Flutter', 'Gemini AI'],
    videoUrl: '/videos/showreel.mp4',
    posterUrl: '/videos/showreel-poster.png',
    repoUrl: 'https://github.com/Jeysson16',
    screens: [
      { src: '/images/showcases/dechy-2-plano2d.png', caption: 'DECHY · Plano 2D generado en vivo en la calculadora de cielo raso' },
      { src: '/images/showcases/edusync-4-faculty.png', caption: 'EduSync · Portal Docente con analítica de notas y asistencia' },
      { src: '/images/showcases/dechy-cat-2-productos.png', caption: 'Catálogo DECHY · 218 productos conectados a stock real' },
      { src: '/images/showcases/vivegood-1-hero.png', caption: 'ViveGood · Ecosistema de hábitos saludables impulsado por IA' },
    ],
  },
  {
    id: 'dechy',
    label: 'DECHY · ERP Completo',
    title: 'DECHY · Inventario, SUNAT, Envíos y Calculadora 2D',
    subtitle: 'Recorrido completo (0:34): Panel Admin, Sucursales, Inventario, Ventas POS, SUNAT Producción, Contenedores China→Trujillo con mapa, Calculadora y Plano 2D.',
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
    id: 'edusync',
    label: 'EduSync · Completo + IA',
    title: 'EduSync · Smart Classroom & Tutor IA (Completo)',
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
    title: 'SICOM · Mensajería Corporativa Angular + SignalR',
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
    id: 'catalogo-jieda',
    label: 'Catálogos Jieda / DECHY',
    title: 'Catálogos Comerciales Jieda & DECHY (Completo)',
    subtitle: 'Recorrido completo (0:35): Jieda Hero y catálogo, DECHY Nosotros/Muestras, 218 productos con fotos y precios reales, filtros y cotización WhatsApp.',
    duration: '0:35',
    stack: ['Astro', 'React', 'Firebase', 'E-commerce'],
    videoUrl: '/videos/catalogo-jieda.mp4',
    posterUrl: '/videos/catalogo-jieda-poster.png',
    repoUrl: 'https://github.com/Jeysson16/catalogo-astro',
    liveUrl: 'https://catalogo-dechy.vercel.app',
    screens: [
      { src: '/images/showcases/jieda-1-hero.png', caption: 'Portada comercial JIEDA · Materiales que inspiran diseño' },
      { src: '/images/showcases/dechy-cat-1-hero.png', caption: 'Escaparate DECHY con líneas de producto y buscador instantáneo' },
      { src: '/images/showcases/dechy-cat-2-productos.png', caption: 'Grilla real de 218 productos con categorías, stock y precios en soles' },
    ],
  },
  {
    id: 'vivegood',
    label: 'ViveGood + IA',
    title: 'ViveGood · Hábitos Saludables con IA (Completo)',
    subtitle: 'Recorrido completo (0:22) de principio a fin por la web oficial: Inicio, Acerca de, Características IA, Descarga APK y Contacto.',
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
    subtitle: 'Presentación en 3D de 3 aplicaciones móviles reales: pedidos de restaurante, productividad offline-first y rutinas híbridas.',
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
        {showcaseItems.map((item, idx) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectProject(item.id)}
              className={`group flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? 'border-[#c6ff45] bg-[#c6ff45]/10'
                  : 'border-white/10 bg-[#101311] hover:border-white/25 hover:bg-white/[0.04]'
              }`}
            >
              <span
                className={`mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
                  isSelected
                    ? 'border-[#c6ff45] bg-[#c6ff45] text-[#09100a]'
                    : 'border-white/15 bg-black/30 text-white group-hover:border-[#c6ff45]'
                }`}
              >
                <Play size={14} className="translate-x-[1px]" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">
                    0{idx + 1} · {item.label}
                  </span>
                  <span className="font-mono text-[11px] text-[#c6ff45]">{item.duration}</span>
                </div>
                <p className="mt-1 truncate text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-400">{item.stack.join(' · ')}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
