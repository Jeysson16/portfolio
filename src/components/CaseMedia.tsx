import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Film, Image as ImageIcon, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { Project } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

type Media = { kind: 'image' | 'video'; src: string; title: string; alt?: string; poster?: string };

export function CaseMedia({ project }: { project: Project }) {
  const items = useMemo<Media[]>(() => {
    const captures: Media[] = project.realCaptures?.length
      ? project.realCaptures.map((capture) => ({ kind: 'image', ...capture }))
      : project.image ? [{ kind: 'image', src: project.image, title: 'Vista del producto', alt: project.imageAlt }] : [];
    if (project.videoUrl) captures.push({ kind: 'video', src: project.videoUrl, title: 'Video del proyecto', poster: project.posterUrl });
    return captures;
  }, [project]);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const current = items[index];
  const move = (step: number) => {
    setDirection(step);
    setIndex((value) => (value + step + items.length) % items.length);
  };

  useEffect(() => {
    const element = dialog.current;
    if (zoomed && element && !element.open) element.showModal();
    if (!zoomed && element?.open) element.close();
    if (!zoomed) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = oldOverflow; };
  }, [zoomed]);

  useEffect(() => {
    if (!zoomed || items.length < 2) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        const step = event.key === 'ArrowLeft' ? -1 : 1;
        setDirection(step);
        setIndex((value) => (value + step + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed, items.length]);

  if (!current) {
    return (
      <div style={{ viewTransitionName: `project-media-${project.id}` }}>
        <ProjectArtwork project={project} variant="detail" />
      </div>
    );
  }

  const renderMedia = (large: boolean) => current.kind === 'video'
    ? <video key={current.src} src={current.src} poster={current.poster} controls playsInline preload="metadata" className="case-media-file" />
    : <img src={current.src} alt={current.alt ?? current.title} className="case-media-file" />;

  return (
    <div className="case-media" style={{ viewTransitionName: `project-media-${project.id}` }}>
      <div className="case-stage">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div key={current.src} custom={direction}
            initial={reduced ? false : { opacity: 0, x: direction * 18 }}
            animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: .22 }} className="case-stage-inner">
            {renderMedia(false)}
          </motion.div>
        </AnimatePresence>
        {current.kind === 'image' && <button type="button" className="expand-media" onClick={() => setZoomed(true)} aria-label="Ampliar imagen"><Expand size={18} /></button>}
      </div>
      <div className="case-media-caption">
        <div><span className="mono-label">Vista {index + 1} de {items.length}</span><p>{current.title}</p></div>
        {items.length > 1 && <div className="featured-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Vista anterior"><ChevronLeft size={19} /></button>
          <button type="button" onClick={() => move(1)} aria-label="Vista siguiente"><ChevronRight size={19} /></button>
        </div>}
      </div>
      {items.length > 1 && <div className="media-thumbnails" aria-label="Seleccionar vista">
        {items.map((item, i) => <button type="button" key={item.src} className={i === index ? 'selected' : ''}
          aria-label={item.title} aria-pressed={i === index} onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}>
          {item.kind === 'image' ? <img src={item.src} alt="" loading="lazy" /> : item.poster ? <img src={item.poster} alt="" loading="lazy" /> : <Film size={20} />}
          <span>{item.kind === 'video' ? <Film size={13} /> : <ImageIcon size={13} />}</span>
        </button>)}
      </div>}
      <dialog ref={dialog} className="media-dialog" onClose={() => setZoomed(false)}
        onClick={(event) => { if (event.target === event.currentTarget) setZoomed(false); }}>
        <div className="dialog-top"><p>{current.title}</p><button type="button" onClick={() => setZoomed(false)} aria-label="Cerrar imagen"><X size={22} /></button></div>
        <div className="dialog-image">{zoomed && renderMedia(true)}</div>
        {items.length > 1 && <div className="dialog-controls featured-controls">
          <button type="button" onClick={() => move(-1)} aria-label="Vista anterior"><ChevronLeft size={20} /></button>
          <span>{index + 1} / {items.length}</span>
          <button type="button" onClick={() => move(1)} aria-label="Vista siguiente"><ChevronRight size={20} /></button>
        </div>}
      </dialog>
    </div>
  );
}
