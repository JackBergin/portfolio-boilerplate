import React, { useState } from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [expanded, setExpanded] = useState(false);
  const hasBullets = project.bullets && project.bullets.length > 0;

  return (
    <article
      className={`card rise ${project.featured ? 'card--featured' : ''}`}
    >
      <div className="flex flex-col gap-2 mb-3">
        <h3 className="font-display text-lg text-ink">{project.title}</h3>
        <p className="font-mono text-xs uppercase tracking-wider text-a1">
          {project.company}
          {project.period ? ` · ${project.period}` : ''}
        </p>
      </div>

      <p className="text-ink/75 mb-4">{project.summary}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span key={tag} className="chip text-[0.65rem]">
            {tag}
          </span>
        ))}
      </div>

      {expanded && hasBullets && (
        <ul className="space-y-2 mb-4 border-t border-a1/20 pt-4">
          {project.bullets!.map((bullet) => (
            <li key={bullet.slice(0, 40)} className="flex gap-2 text-sm text-ink/70">
              <span className="text-a1 shrink-0">—</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-wrap gap-3">
        {hasBullets && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="btn btn--ghost text-[0.7rem] py-2 px-4"
          >
            {expanded ? 'Hide details' : 'Details'}
          </button>
        )}
        {project.link && (
          <a
            href={project.link}
            className="btn text-[0.7rem] py-2 px-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            View repo
          </a>
        )}
      </div>
    </article>
  );
};

export default ProjectCard;
