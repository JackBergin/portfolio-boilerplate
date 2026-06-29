import React from 'react';
import { experience } from '../data/portfolio';

const accentFill: Record<string, string> = {
  a1: 'fill-a1',
  a2: 'fill-a2',
  a3: 'fill-a3',
  a4: 'fill-a4',
};

const Experience: React.FC = () => (
  <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
    <p className="kicker text-ink/60 mb-3 rise">Experience</p>
    <h2 className="font-display text-4xl sm:text-5xl text-ink mb-12 rise">
      Work history
    </h2>
    <div className="space-y-0">
      {experience.map((role, index) => (
        <article
          key={`${role.company}-${role.period}`}
          className={`rise ${index > 0 ? 'pt-10 mt-10 border-t border-a1/30' : ''}`}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display text-xl text-ink">{role.title}</h3>
              <p className="font-mono text-sm uppercase tracking-wider text-a1 mt-1">
                {role.company}
              </p>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink/55 shrink-0">
              {role.period}
            </p>
          </div>
          <ul className="space-y-3">
            {role.points.map((point) => (
              <li key={point.slice(0, 40)} className="flex gap-3 text-ink/75">
                <span
                  className={`mt-2 h-1.5 w-1.5 shrink-0 ${accentFill[role.accent]}`}
                  aria-hidden
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
