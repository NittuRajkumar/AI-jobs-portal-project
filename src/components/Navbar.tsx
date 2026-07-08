import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const links = [
  { to: '/', label: 'Home' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/saved', label: 'Saved' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, toggleTheme, savedJobs } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/20 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-400 text-xl text-white shadow-soft">
            ✦
          </span>
          AI Jobs
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-brand-600 dark:text-brand-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-700 shadow-sm transition hover:scale-105 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} />}
          </button>
          <Link
            to="/saved"
            className="hidden rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 md:inline-flex"
          >
            Saved ({savedJobs.length})
          </Link>
          <button
            type="button"
            className="rounded-full border border-slate-200 p-2.5 text-slate-700 dark:border-slate-700 dark:text-slate-100 md:hidden"
            onClick={() => setIsOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-lg dark:border-slate-800 dark:bg-slate-950/95 md:hidden"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `mb-3 block rounded-2xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-brand-50 text-brand-600 dark:bg-slate-800 dark:text-brand-300' : 'text-slate-600 dark:text-slate-300'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/saved" onClick={() => setIsOpen(false)} className="mt-2 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900">
            Saved ({savedJobs.length})
          </Link>
        </motion.div>
      )}
    </header>
  );
}
