import { FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 px-4 py-12 dark:border-slate-800 dark:bg-slate-950/70 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">AI Jobs</h3>
          <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-slate-400">
            Discover high-impact opportunities at the world’s most ambitious AI companies.
          </p>
        </div>
        <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
          <a href="https://linkedin.com" aria-label="LinkedIn" className="rounded-full border border-slate-200 p-3 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700">
            <FiLinkedin />
          </a>
          <a href="https://twitter.com" aria-label="Twitter" className="rounded-full border border-slate-200 p-3 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700">
            <FiTwitter />
          </a>
          <a href="https://github.com" aria-label="GitHub" className="rounded-full border border-slate-200 p-3 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700">
            <FiGithub />
          </a>
        </div>
      </div>
    </footer>
  );
}
