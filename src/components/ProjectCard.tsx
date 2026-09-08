import React from 'react';
import { ArrowUpRight, Code2, Layers3 } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const accentStyles = {
  lime: 'from-lime-300/25 via-lime-400/5 to-transparent text-lime-200 border-lime-300/30',
  orange: 'from-orange-400/25 via-orange-400/5 to-transparent text-orange-200 border-orange-300/30',
  blue: 'from-sky-400/25 via-sky-400/5 to-transparent text-sky-200 border-sky-300/30',
  violet: 'from-violet-400/25 via-violet-400/5 to-transparent text-violet-200 border-violet-300/30',
};

export const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  const accent = accentStyles[project.accent];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#101311] transition duration-500 hover:-translate-y-2 hover:border-white/25">
      <button onClick={() => onClick(project)} className="flex h-full flex-col text-left" aria-label={`Abrir detalles de ${project.title}`}>
        <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#171b18]">
          {project.image ? (
            <img src={project.image} alt={project.imageAlt} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
          ) : (
            <div className={`flex h-full items-end bg-gradient-to-br ${accent} p-6`}>
              <div className="rounded-2xl border border-white/15 bg-black/20 p-4 backdrop-blur-sm"><Layers3 size={32} /></div>
              <span className="ml-auto text-xs font-semibold uppercase tracking-[0.2em] text-white/60">API + IA</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101311]/80 via-transparent to-transparent" />
          <span className={`absolute left-4 top-4 rounded-full border bg-black/50 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] backdrop-blur ${accent}`}>{project.eyebrow}</span>
          {project.image && <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[0.65rem] font-medium text-white/75 backdrop-blur">Captura de la solución</span>}
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-4 flex items-start justify-between gap-5">
            <h3 className="max-w-[16rem] text-2xl font-semibold leading-tight tracking-[-0.04em] text-white">{project.title}</h3>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white transition group-hover:border-[#c6ff45] group-hover:bg-[#c6ff45] group-hover:text-[#09100a]"><ArrowUpRight size={18} /></span>
          </div>
          <p className="mb-6 text-[0.95rem] leading-7 text-zinc-400">{project.shortDescription}</p>
          <div className="mt-auto flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-400">{tag}</span>)}</div>
        </div>
      </button>
      <a href={project.repoUrl} target="_blank" rel="noreferrer" className="absolute right-6 top-[calc(40%-1.25rem)] hidden items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white hover:text-black md:group-hover:flex" onClick={(event) => event.stopPropagation()}><Code2 size={15} /> Código</a>
    </article>
  );
};
