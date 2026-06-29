import React from 'react';
import { Link } from 'gatsby';
import { professionalProjects } from '../data/portfolio';
import ProjectCard from './ProjectCard';

const FeaturedProjects: React.FC = () => {
  const featured = professionalProjects.filter((p) => p.featured);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
      <p className="kicker text-ink/60 mb-3 rise">Featured</p>
      <h2 className="font-display text-4xl sm:text-5xl text-ink mb-4 rise">
        Selected work
      </h2>
      <p className="max-w-2xl text-ink/75 mb-12 rise">
        Recent full-stack and data infrastructure projects across customer platforms,
        real-time dashboards, and developer tooling.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {featured.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      <Link to="/projects/professional" className="btn rise">
        View all work
      </Link>
    </section>
  );
};

export default FeaturedProjects;
