import React, { useState } from 'react';
import { Download, Film, Github, Play, SlidersHorizontal, Sparkles } from 'lucide-react';
import { InteractiveMockPreview } from './InteractiveMockPreview';
import type { MockDemoId } from '../data/projects';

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
  mockDemoId?: MockDemoId;
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'showreel',
    label: 'Showreel 2026',
    title: 'Showreel · Frontend Angular & Full-Stack',
    subtitle: 'Resumen animado de 30 s con mis 5 soluciones principales en movimiento y resultados simulados.',
    duration: '0:30',
    stack: ['Angular', 'TypeScript', 'React', 'Node.js', 'FastAPI'],
    videoUrl: '/videos/showreel.mp4',
    posterUrl: '/videos/showreel-poster.png',
    repoUrl: 'https://github.com/Jeysson16',
    mockDemoId: 'enterprise-chat',
  },
  {
    id: 'enterprise-chat',
    label: 'Enterprise Chat',
    title: 'Enterprise Real-time Chat (Angular + SignalR)',
    subtitle: 'Mensajería corporativa en tiempo real con canales por departamento, JWT y baja latencia.',
    duration: '0:18',
    stack: ['Angular', 'TypeScript', '.NET', 'SignalR'],
    videoUrl: '/videos/enterprise-chat.mp4',
    posterUrl: '/videos/enterprise-chat-poster.png',
    repoUrl: 'https://github.com/Jeysson16/chat-frontend',
    mockDemoId: 'enterprise-chat',
  },
  {
    id: 'dechy',
    label: 'DECHY Inventario',
    title: 'DECHY · Operaciones e Inventario',
    subtitle: 'Dashboard operativo con KPIs, alertas de stock bajo y reposición inmediata sobre datos demo.',
    duration: '0:18',
    stack: ['React', 'TypeScript', 'Node.js'],
    videoUrl: '/videos/dechy.mp4',
    posterUrl: '/videos/dechy-poster.png',
    repoUrl: 'https://github.com/Jeysson16/dechy-inventario',
    mockDemoId: 'dechy',
  },
  {
    id: 'etral',
    label: 'ETRAL Backoffice',
    title: 'ETRAL · Backoffice Industrial',
    subtitle: 'Telemetría de líneas, indicador OEE y control de permisos por rol (RBAC) para planta.',
    duration: '0:18',
    stack: ['React', 'TypeScript', 'RBAC'],
    videoUrl: '/videos/etral.mp4',
    posterUrl: '/videos/etral-poster.png',
    repoUrl: 'https://github.com/Jeysson16/etral-backoffice',
    mockDemoId: 'etral',
  },
  {
    id: 'nutrivision',
    label: 'AI NutriVision',
    title: 'AI NutriVision · FastAPI + Gemini Vision',
    subtitle: 'Microservicio Docker que detecta alimentos desde una foto y devuelve macros y calorías en JSON.',
    duration: '0:18',
    stack: ['Python', 'FastAPI', 'Gemini Vision', 'Docker'],
    videoUrl: '/videos/nutrivision.mp4',
    posterUrl: '/videos/nutrivision-poster.png',
    repoUrl: 'https://github.com/Jeysson16/backend-comidas',
    mockDemoId: 'nutrivision',
  },
  {
    id: 'edusync',
    label: 'EduSync + IA',
    title: 'EduSync · Aula Conectada',
    subtitle: 'Seguimiento de asistencia, entregas y asistente de estudio Gemini AI en una misma vista.',
    duration: '0:18',
    stack: ['React', 'Gemini AI', 'UX'],
    videoUrl: '/videos/edusync.mp4',
    posterUrl: '/videos/edusync-poster.png',
    repoUrl: 'https://github.com/Jeysson16/edusync',
    mockDemoId: 'edusync',
  },
];

export const VideoShowcaseGallery = () => {
  const [selectedId, setSelectedId] = useState(showcaseItems[0].id);
  const [mode, setMode] = useState<'video' | 'mock'>('video');

  const active = showcaseItems.find((item) => item.id === selectedId) ?? showcaseItems[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_.65fr]">
      <div className="overflow-hidden rounded-[1.8rem] border border-white/15 bg-[#101411] shadow-2xl shadow-black/40">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#141915] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                mode === 'video'
                  ? 'bg-[#c6ff45] text-[#09100a]'
                  : 'border border-white/10 text-zinc-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <Film size={14} /> Video animado (MP4)
            </button>
            {active.mockDemoId && (
              <button
                type="button"
                onClick={() => setMode('mock')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  mode === 'mock'
                    ? 'bg-[#c6ff45] text-[#09100a]'
                    : 'border border-white/10 text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                <SlidersHorizontal size={14} /> Probar demo interactivo
              </button>
            )}
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
            Duración {active.duration} · Listo para LinkedIn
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
            active.mockDemoId && (
              <div className="h-full w-full overflow-y-auto">
                <InteractiveMockPreview demoId={active.mockDemoId} />
              </div>
            )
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
            <a
              href={active.videoUrl}
              download={`${active.id}-jeysson.mp4`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c6ff45] px-4 py-2.5 text-xs font-bold text-[#09100a] transition hover:bg-white"
            >
              <Download size={14} /> Descargar MP4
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
            <Sparkles size={13} /> Playlist de soluciones
          </p>
          <span className="text-xs text-zinc-500">{showcaseItems.length} videos</span>
        </div>
        {showcaseItems.map((item, idx) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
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
