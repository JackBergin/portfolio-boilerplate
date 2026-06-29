import React from 'react';
import { skills } from '../data/portfolio';

const Skills: React.FC = () => (
  <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
    <p className="kicker text-ink/60 mb-3 rise">Skills</p>
    <h2 className="font-display text-4xl sm:text-5xl text-ink mb-12 rise">
      Tooling & stack
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {skills.map((group) => (
        <div key={group.title} className="card rise">
          <p className="kicker text-[0.65rem] mb-4">{group.title}</p>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
