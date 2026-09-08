import React, { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Project } from '../data/projects';

interface ProjectModalProps { project: Project; isOpen: boolean; onClose: () => void; }

export const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', close);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', close); document.body.style.overflow = ''; };
  }, [onClose]);
  if (!isOpen) return null;
  return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-[#060806]/75 p-4 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label={project.title} onMouseDown={onClose}>
    <motion.section initial={{ opacity: 0, scale: .96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .97, y: 12 }} transition={{ duration: .25 }} className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[1.8rem] border border-white/15 bg-[#111512] md:grid-cols-[1.05fr_.95fr]" onMouseDown={(event) => event.stopPropagation()}>
      <button onClick={onClose} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/45 text-white hover:bg-white hover:text-black" aria-label="Cerrar"><X size={19} /></button>
      <div className="min-h-72 bg-[#191e1a]">{project.image ? <img src={project.image} alt={project.imageAlt} className="h-full min-h-72 w-full object-cover object-top" /> : <div className="flex h-full min-h-72 items-end bg-gradient-to-br from-violet-400/30 to-[#191e1a] p-8 text-sm font-bold uppercase tracking-[0.2em] text-violet-100">Arquitectura & IA</div>}</div>
      <div className="flex flex-col p-7 sm:p-10">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#c6ff45]">{project.eyebrow}</p>
        <h2 className="text-3xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-4xl">{project.title}</h2>
        <p className="mt-6 text-base leading-7 text-zinc-300">{project.fullDescription}</p>
        <p className="mt-5 border-l-2 border-[#c6ff45] pl-4 text-sm leading-6 text-zinc-400">{project.outcome}</p>
        {!project.image && <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4"><p className="text-[.65rem] font-bold uppercase tracking-[.14em] text-[#c6ff45]">Vista técnica</p><div className="mt-3 flex flex-wrap gap-2">{project.screen.map((item) => <span key={item} className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-zinc-300">{item}</span>)}</div></div>}
        <div className="mt-7 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-300">{tag}</span>)}</div>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white hover:text-black"><Github size={17} /> Ver código</a>
          {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#c6ff45] px-5 py-3 text-sm font-semibold text-[#0a1109] transition hover:bg-white">Visitar solución <ArrowUpRight size={17} /></a>}
        </div>
      </div>
    </motion.section>
  </motion.div>;
};
