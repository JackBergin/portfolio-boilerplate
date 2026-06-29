import React from 'react';
import { aboutStats } from '../data/portfolio';

const About: React.FC = () => (
  <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
    <p className="kicker text-ink/60 mb-3 rise">About</p>
    <h2 className="font-display text-4xl sm:text-5xl text-ink mb-12 rise">
      Engineering at scale
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {aboutStats.map((stat) => (
        <div key={stat.label} className="card rise">
          <p className="kicker text-[0.65rem] mb-3">{stat.label}</p>
          <p className="font-display text-2xl text-ink mb-2">{stat.value}</p>
          <p className="text-sm text-ink/65">{stat.detail}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
