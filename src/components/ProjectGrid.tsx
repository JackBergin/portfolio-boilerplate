import React, { useMemo, useState } from 'react';
import { collectTags } from '../data/portfolio';
import { Project } from '../types';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  projects: Project[];
  filterable?: boolean;
}

const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  filterable = true,
}) => {
  const tags = useMemo(() => collectTags(projects), [projects]);
  const [activeTag, setActiveTag] = useState<string>('All');

  const filtered = useMemo(() => {
    if (!filterable || activeTag === 'All') return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [projects, activeTag, filterable]);

  return (
    <div>
      {filterable && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10 rise">
          <button
            type="button"
            onClick={() => setActiveTag('All')}
            className={`chip chip--btn ${activeTag === 'All' ? 'chip--active' : ''}`}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`chip chip--btn ${activeTag === tag ? 'chip--active' : ''}`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="font-mono text-sm uppercase tracking-wider text-ink/50">
          No projects match this filter.
        </p>
      )}
    </div>
  );
};

export default ProjectGrid;
