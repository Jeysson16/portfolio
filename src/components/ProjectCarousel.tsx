import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers3, Smartphone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Project } from '../data/projects';

interface ProjectCarouselProps {
  project: Project;
  compact?: boolean;
}

type Slide = {
  id: string;
  type: 'capture' | 'technical';
  title: string;
  description: string;
  src?: string;
  alt?: string;
};

const accents = {
  lime: 'from-lime-300/30 via-emerald-300/10',
  orange: 'from-orange-400/30 via-amber-300/10',
  blue: 'from-sky-400/30 via-cyan-300/10',
  violet: 'from-violet-400/30 via-fuchsia-300/10',
  pink: 'from-pink-400/30 via-rose-300/10',
};

const buildSlides = (project: Project): Slide[] => {
  const capture = project.image
    ? [{ id: 'capture', type: 'capture' as const, title: 'Captura de la solución', description: 'Vista disponible del producto', src: project.image, alt: project.imageAlt }]
    : [];

  return [
    ...capture,
    ...project.screen.map((screen, index) => ({
      id: `flow-${index}`,
      type: 'technical' as const,
      title: screen,
      description: index === 0 ? 'Flujo principal del producto' : 'Vista funcional del proyecto',
    })),
  ];
};

export const ProjectCarousel = ({ project, compact = false }: ProjectCarouselProps) => {
  const slides = useMemo(() => buildSlides(project), [project]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => setActiveIndex(0), [project.id]);

  const goTo = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return <div className="overflow-hidden bg-[#171b18]">
    <div className={`relative overflow-hidden ${compact ? 'aspect-[16/10]' : 'min-h-72 md:min-h-full'}`}>
      <AnimatePresence mode="wait">
        <motion.div key={activeSlide.id} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .22 }} className="absolute inset-0">
          {activeSlide.type === 'capture' && activeSlide.src ?
            <img src={activeSlide.src} alt={activeSlide.alt} className="h-full w-full object-cover object-top" /> :
            <div className={`flex h-full flex-col justify-between bg-gradient-to-br ${accents[project.accent]} to-[#121613] p-5 sm:p-7`}>
              <div className="flex items-center justify-between text-[.65rem] font-bold uppercase tracking-[.16em] text-white/60"><span className="inline-flex items-center gap-2"><Layers3 size={14} /> Vista técnica</span>{project.category === 'Mobile' && <Smartphone size={17} />}</div>
              <div>
                <p className="max-w-md text-2xl font-semibold tracking-[-.045em] text-white sm:text-3xl">{activeSlide.title}</p>
                <p className="mt-2 text-sm text-zinc-300">{activeSlide.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-white/70">
                {project.tags.slice(0, 4).map((tag) => <span key={tag} className="border border-white/10 bg-black/15 px-3 py-2">{tag}</span>)}
              </div>
            </div>}
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#101311] px-3 py-2.5">
      <p className="min-w-0 truncate text-[.68rem] font-medium uppercase tracking-[.1em] text-zinc-400"><span className="text-[#c6ff45]">{activeIndex + 1}/{slides.length}</span> · {activeSlide.title}</p>
      <div className="flex shrink-0 border border-white/10">
        <button type="button" onClick={() => goTo(-1)} className="grid h-8 w-8 place-items-center text-zinc-300 transition hover:bg-white hover:text-black" aria-label={`Ver vista anterior de ${project.title}`}><ChevronLeft size={16} /></button>
        <button type="button" onClick={() => goTo(1)} className="grid h-8 w-8 place-items-center border-l border-white/10 text-zinc-300 transition hover:bg-white hover:text-black" aria-label={`Ver siguiente vista de ${project.title}`}><ChevronRight size={16} /></button>
      </div>
    </div>
  </div>;
};
