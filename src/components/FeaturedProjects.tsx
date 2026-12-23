import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

const featured = projects.filter((project) => project.featured && project.image).slice(0, 4);

export function FeaturedProjects() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const reduced = useReducedMotion();
  const project = featured[index];

  useEffect(() => {
    if (!playing || interacting || reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % featured.length), 8000);
    return () => window.clearInterval(timer);
  }, [playing, interacting, reduced, index]);

  const move = (direction: number) => {
    setPlaying(false);
    setIndex((current) => (current + direction + featured.length) % featured.length);
  };

  return (
    <div className="featured-panel"
      onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false); }}>
      <div className="featured-top">
        <span className="eyebrow"><span className="signal-dot" /> Proyecto destacado</span>
        <span className="mono-label">Selección / {String(index + 1).padStart(2, '0')}</span>
      </div>
      <a className="featured-art-link" href={`/proyectos/${project.id}`} aria-label={`Abrir caso de ${project.title}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={project.id}
            initial={reduced ? false : { opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: .98 }}
            transition={{ duration: .32 }}>
            <ProjectArtwork project={project} variant="hero" eager />
          </motion.div>
        </AnimatePresence>
      </a>
      <div className="featured-bottom">
        <div className="min-w-0">
          <p className="mono-label">{project.eyebrow}</p>
          <a className="featured-title" href={`/proyectos/${project.id}`}>
            {project.title.split(' · ')[0]} <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="featured-controls">
          {!reduced && <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pausar rotación' : 'Reanudar rotación'}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>}
          <button type="button" onClick={() => move(-1)} aria-label="Proyecto anterior"><ArrowLeft size={17} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Proyecto siguiente"><ArrowRight size={17} /></button>
        </div>
      </div>
      <div className="featured-indicators" aria-label="Seleccionar proyecto destacado">
        {featured.map((item, i) => <button key={item.id} type="button" className={i === index ? 'active' : ''}
          onClick={() => { setPlaying(false); setIndex(i); }} aria-label={item.title} aria-pressed={i === index} />)}
      </div>
    </div>
  );
}
