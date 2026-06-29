import React from 'react';
import { HeadFC } from 'gatsby';
import { ThemeProvider } from '../../context/ThemeContext';
import Layout from '../../components/Layout';
import ProjectGrid from '../../components/ProjectGrid';
import { about, personalProjects } from '../../data/portfolio';

const PersonalProjectsPage: React.FC = () => (
  <ThemeProvider>
    <Layout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="kicker text-ink/60 mb-3 rise">Personal</p>
        <h1 className="font-display text-[clamp(2.4rem,7vw,3.5rem)] text-ink mb-4 rise">
          Personal projects
        </h1>
        <p className="max-w-2xl text-lg text-ink/75 mb-12 rise">
          Side projects and academic work spanning financial analytics, robotics,
          computer vision, embedded systems, and environmental engineering.
        </p>
        <ProjectGrid projects={personalProjects} filterable />
      </section>
    </Layout>
  </ThemeProvider>
);

export default PersonalProjectsPage;

export const Head: HeadFC = () => (
  <>
    <title>Personal — {about.name}</title>
    <meta
      name="description"
      content="Personal and academic projects by Jack Bergin — robotics, IoT, computer vision, and full-stack side work."
    />
  </>
);
