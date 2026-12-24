import React from 'react';
import { ArrowUpRight, Film } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  project: Project;
  index: number;
  lead?: boolean;
}

export function ProjectCard({ project, index, lead = false }: ProjectCardProps) {
  const href = `/proyectos/${project.id}`;

  const activateTransition = (event: React.MouseEvent<HTMLElement>) => {
    const card = event.currentTarget.closest('.work-card');
    const media = card?.querySelector<HTMLElement>('.work-art-link');
    const title = card?.querySelector<HTMLElement>('h3');
    if (media) media.style.viewTransitionName = `project-media-${project.id}`;
    if (title) title.style.viewTransitionName = `project-title-${project.id}`;
  };

  return (
    <article className={`work-card ${lead ? 'work-card--lead' : ''}`}>
      <a
        href={href}
        className="work-art-link"
        aria-label={`Abrir ${project.title}`}
        onClick={activateTransition}
      >
        <ProjectArtwork project={project} />
      </a>
      <div className="work-card-content">
        <div className="work-card-meta">
          <span className="eyebrow">{project.category}</span>
          <span className="mono-label">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h3>
          <a href={href} onClick={activateTransition}>{project.title}</a>
        </h3>
        <p className="work-description">{project.shortDescription}</p>
        <div className="tag-list">{project.tags.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="case-link" href={href} onClick={activateTransition}>
          <span>Ver detalles {project.videoUrl && <Film size={14} aria-label="Incluye demo" />}</span>
          <span className="case-arrow"><ArrowUpRight size={16} /></span>
        </a>
      </div>
    </article>
  );
}
