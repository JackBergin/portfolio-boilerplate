import React from 'react';
import { Link } from 'gatsby';
import { about, contact } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';

interface LayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects/professional', label: 'Work' },
  { to: '/projects/personal', label: 'Personal' },
];

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="grid-bg min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-a1/30 bg-bg/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="font-display text-lg text-ink no-underline">
            {about.name}
          </Link>

          <nav className="hidden sm:flex items-center gap-6">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="nav-link"
                activeClassName="nav-link--active"
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="chip chip--btn text-[0.65rem]"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? 'Dark mode' : 'Light mode'}
            </button>
          </div>
        </div>

        <nav className="sm:hidden flex items-center justify-center gap-4 pb-3 px-4">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className="nav-link"
              activeClassName="nav-link--active"
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-a1/30 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <p className="kicker mb-4">Contact</p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="btn btn--ghost">
              Email
            </a>
            <a
              href={contact.linkedin}
              className="btn btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href={contact.github}
              className="btn btn--ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-ink/50">
            © {new Date().getFullYear()} {about.name} · {about.location}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
