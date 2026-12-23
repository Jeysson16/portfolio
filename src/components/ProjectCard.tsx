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
  return (
    <article className={`work-card ${lead ? 'work-card--lead' : ''}`}>
      <a href={href} className="work-art-link" aria-label={`Abrir ${project.title}`}>
        <ProjectArtwork project={project} />
      </a>
      <div className="work-card-content">
        <div className="work-card-meta">
          <span className="eyebrow">{project.category}</span>
          <span className="mono-label">{String(index + 1).padStart(2, '0')} / Proyecto</span>
        </div>
        <h3><a href={href}>{project.title}</a></h3>
        <p className="work-description">{project.shortDescription}</p>
        <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <a className="case-link" href={href}>
          <span>Explorar caso {project.videoUrl && <Film size={15} aria-label="Incluye video" />}</span>
          <span className="case-arrow"><ArrowUpRight size={19} /></span>
        </a>
      </div>
    </article>
  );
}
