import React from 'react';
import { Link, HeadFC } from 'gatsby';
import { ThemeProvider } from '../context/ThemeContext';
import Layout from '../components/Layout';
import { notFound } from '../data/portfolio';

const NotFoundPage: React.FC = () => (
  <ThemeProvider>
    <Layout>
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="kicker mb-4">{notFound.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl text-ink mb-4">
          {notFound.headline}
        </h1>
        <p className="text-lg text-ink/70 mb-10">{notFound.subtext}</p>
        <Link to="/" className="btn">
          {notFound.ctaLabel}
        </Link>
      </section>
    </Layout>
  </ThemeProvider>
);

export default NotFoundPage;

export const Head: HeadFC = () => (
  <>
    <title>404 — Coordinates not found</title>
    <meta name="robots" content="noindex" />
  </>
);
