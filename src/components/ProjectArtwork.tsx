import React from 'react';
import type { Project } from '../data/projects';

interface ArtworkProps {
  project: Project;
  variant?: 'hero' | 'card' | 'detail';
  eager?: boolean;
}

export function ProjectArtwork({ project, variant = 'card', eager = false }: ArtworkProps) {
  return (
    <div className={`project-art project-art--${variant} art-${project.accent}`} aria-hidden="true">
      <div className="art-grid" />
      {variant !== 'card' && (
        <>
          <div className="art-orbit art-orbit-one" />
          <div className="art-orbit art-orbit-two" />
        </>
      )}
      <div className="art-window">
        <div className="art-window-bar">
          <span className="art-window-dots"><i /><i /><i /></span>
          <span>{project.title.split(' · ')[0]}</span>
          <span className="art-window-mark">⌘</span>
        </div>
        {project.image ? (
          <img
            src={project.image}
            alt=""
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className="art-image"
          />
        ) : (
          <div className="art-placeholder"><span>✳</span><strong>{project.title}</strong></div>
        )}
      </div>
    </div>
  );
}
