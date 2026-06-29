import React from 'react';
import { HeadFC } from 'gatsby';
import { ThemeProvider } from '../../context/ThemeContext';
import Layout from '../../components/Layout';
import ProjectGrid from '../../components/ProjectGrid';
import { about, professionalProjects } from '../../data/portfolio';

const ProfessionalProjectsPage: React.FC = () => (
  <ThemeProvider>
    <Layout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="kicker text-ink/60 mb-3 rise">Work</p>
        <h1 className="font-display text-[clamp(2.4rem,7vw,3.5rem)] text-ink mb-4 rise">
          Professional projects
        </h1>
        <p className="max-w-2xl text-lg text-ink/75 mb-12 rise">
          Full-stack applications, data infrastructure, and internal tooling built
          across Aquatic Labs and Symbotic — from customer-facing platforms to
          robotics test automation.
        </p>
        <ProjectGrid projects={professionalProjects} filterable />
      </section>
    </Layout>
  </ThemeProvider>
);

export default ProfessionalProjectsPage;

export const Head: HeadFC = () => (
  <>
    <title>Work — {about.name}</title>
    <meta
      name="description"
      content="Professional software projects by Jack Bergin — full stack, IoT, data platforms, and robotics tooling."
    />
  </>
);
