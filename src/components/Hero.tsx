import React from 'react';
import { Link } from 'gatsby';
import { about } from '../data/portfolio';

const Hero: React.FC = () => (
  <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
    <p className="kicker mb-4 rise">DWG-001 / Portfolio</p>
    <h1 className="font-display text-[clamp(2.5rem,7vw,3.5rem)] text-ink mb-4 rise">
      {about.name}
    </h1>
    <p className="font-mono text-sm uppercase tracking-widest text-a1 mb-6 rise">
      {about.title}
    </p>
    <p className="font-mono text-xs uppercase tracking-wider text-ink/60 mb-8 rise">
      {about.tagline} · {about.location}
    </p>
    <p className="max-w-2xl text-lg text-ink/75 mb-10 rise">{about.blurb}</p>
    <div className="flex flex-wrap gap-4 rise">
      <Link to="/projects/professional" className="btn">
        View work
      </Link>
      <Link to="/projects/personal" className="btn btn--ghost">
        Personal projects
      </Link>
    </div>
  </section>
);

export default Hero;
