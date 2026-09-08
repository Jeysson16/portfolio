import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { projects, type Project } from '../data/projects';

const filters = ['Todos', 'Freelance', 'Web', 'Mobile', 'IA'] as const;
export const ProjectsGallery = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>('Todos');
  const [expanded, setExpanded] = useState(false);
  const filtered = useMemo(() => filter === 'Todos' ? projects : projects.filter((project) => project.category === filter), [filter]);
  const visible = expanded ? filtered : filtered.slice(0, 6);
  return <>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-2">{filters.map((item) => <button key={item} onClick={() => { setFilter(item); setExpanded(false); }} className={`rounded-full border px-4 py-2 text-sm font-medium transition ${filter === item ? 'border-[#c6ff45] bg-[#c6ff45] text-[#09100a]' : 'border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'}`}>{item}</button>)}</div>
      <p className="text-sm text-zinc-500">{filtered.length} proyectos</p>
    </div>
    <motion.div layout className="grid gap-5 md:grid-cols-2">{visible.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onClick={setSelectedProject}/>)}</motion.div>
    {filtered.length > 6 && <div className="mt-10 flex justify-center"><button onClick={() => setExpanded(!expanded)} className="rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition hover:border-[#c6ff45] hover:bg-[#c6ff45] hover:text-[#09100a]">{expanded ? 'Mostrar selección' : `Ver los ${filtered.length} proyectos`}</button></div>}
    <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} isOpen onClose={() => setSelectedProject(null)}/>}</AnimatePresence>
  </>;
};
