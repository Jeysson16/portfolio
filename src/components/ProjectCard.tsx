import React from 'react';
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Project } from '../data/projects';
import { ProjectCarousel } from './ProjectCarousel';

interface ProjectCardProps { project: Project; onClick: (project: Project) => void; index: number; }
export const ProjectCard = ({ project, onClick, index }: ProjectCardProps) => {
  return <motion.article layout initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: Math.min(index * .045, .3) }} whileHover={{ y: -8 }} className="project-card group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#101311]">
    <ProjectCarousel project={project} compact />
    <div className="flex flex-1 flex-col p-6 sm:p-7">
      <p className="mb-3 text-[.65rem] font-bold uppercase tracking-[.16em] text-[#c6ff45]">{project.eyebrow}</p>
        <div className="mb-4 flex items-start justify-between gap-5"><h3 className="max-w-[17rem] text-2xl font-semibold leading-tight tracking-[-.04em] text-white">{project.title}</h3><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-white transition group-hover:border-[#c6ff45] group-hover:bg-[#c6ff45] group-hover:text-[#09100a]"><ArrowUpRight size={18}/></span></div>
        <p className="mb-6 text-[.95rem] leading-7 text-zinc-400">{project.shortDescription}</p>
        <div className="mt-auto grid grid-cols-2 gap-2">{project.tags.map((tag) => <span key={tag} className="border border-white/10 px-3 py-2 text-center text-xs font-medium text-zinc-400">{tag}</span>)}</div>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-semibold">
          <button onClick={() => onClick(project)} className="inline-flex items-center gap-1.5 text-[#c6ff45] transition hover:text-white" aria-label={`Abrir detalles de ${project.title}`}>Ver caso <ArrowUpRight size={16} /></button>
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"><Code2 size={15} /> Código</a>
          {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-zinc-300 transition hover:text-white"><ExternalLink size={15} /> Producción</a>}
        </div>
      </div>
  </motion.article>;
};
