import React, { useMemo, useState } from 'react';
import { Grid2X2, List, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/projects';
import { ProjectCard } from './ProjectCard';

const filters = ['Todos', 'Freelance', 'Web', 'Mobile', 'IA'] as const;
type Filter = typeof filters[number];

export function ProjectsGallery() {
  const [filter, setFilter] = useState<Filter>('Todos');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const reduced = useReducedMotion();

  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('es');
    return projects.filter((project) =>
      (filter === 'Todos' || project.category === filter) &&
      (!term || [project.title, project.eyebrow, project.category, ...project.tags].join(' ').toLocaleLowerCase('es').includes(term))
    );
  }, [filter, query]);

  const visible = expanded || view === 'list' ? filtered : filtered.slice(0, 6);

  return (
    <>
      <div className="gallery-toolbar">
        <div className="filter-list" aria-label="Filtrar proyectos">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className={filter === item ? 'filter-chip active' : 'filter-chip'}
              onClick={() => { setFilter(item); setExpanded(false); }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="gallery-tools">
          <label className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(event) => { setQuery(event.target.value); setExpanded(false); }}
              placeholder="Buscar proyecto"
              aria-label="Buscar proyecto o tecnología"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Limpiar búsqueda">
                <X size={15} />
              </button>
            )}
          </label>
          <div className="view-switch" aria-label="Vista de proyectos">
            <button type="button" onClick={() => setView('grid')} aria-pressed={view === 'grid'} aria-label="Vista de cuadrícula">
              <Grid2X2 size={17} />
            </button>
            <button type="button" onClick={() => setView('list')} aria-pressed={view === 'list'} aria-label="Vista de lista">
              <List size={18} />
            </button>
          </div>
        </div>
      </div>
      <p className="gallery-count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'proyecto' : 'proyectos'}
      </p>
      {visible.length ? (
        <div className={`work-grid work-grid--${view}`}>
          <AnimatePresence initial={false}>
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                className="work-item"
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="empty-state">
          <p>No hay proyectos que coincidan con la búsqueda.</p>
          <button type="button" className="case-link" onClick={() => { setFilter('Todos'); setQuery(''); }}>
            Limpiar filtros
          </button>
        </div>
      )}
      {filtered.length > 6 && view === 'grid' && (
        <div className="gallery-more">
          <button type="button" className="secondary-action" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Mostrar menos' : `Ver todos (${filtered.length})`}
          </button>
        </div>
      )}
    </>
  );
}
