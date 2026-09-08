import React, { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { projects, type Project } from '../data/projects';

export const ProjectsGallery = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return <>
    <div className="grid gap-5 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.id} project={project} onClick={setSelectedProject} />)}</div>
    {selectedProject && <ProjectModal project={selectedProject} isOpen onClose={() => setSelectedProject(null)} />}
  </>;
};
