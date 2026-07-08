import { motion } from 'framer-motion';

const values = ['Modern product thinking', 'Design-led execution', 'AI-native workflows'];
const techStack = ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'];
const team = ['Ava Chen — Product Lead', 'Noah Patel — Design Director', 'Mina Alvarez — Platform Engineer'];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-slate-200/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-brand-600 dark:text-brand-300">About AI Jobs</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">A premium destination for exceptional talent.</h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">We connect ambitious builders with teams that value design, product craft, and thoughtful engineering.</p>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Mission</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Make exceptional opportunities discoverable, intuitive, and inspiring.</p>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Features</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {values.map((value) => <li key={value}>• {value}</li>)}
            </ul>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Technology</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {techStack.map((tech) => <li key={tech}>• {tech}</li>)}
            </ul>
          </div>
        </div>
        <div className="mt-8 rounded-[28px] border border-slate-200 bg-white/70 p-6 dark:border-slate-800 dark:bg-slate-950/70">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Team</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {team.map((person) => <div key={person} className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">{person}</div>)}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
