import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiBookmark, FiMapPin, FiBriefcase, FiClock, FiArrowRight } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import type { Job } from '../types';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  const { savedJobs, toggleSavedJob, applyToJob } = useAppContext();
  const isSaved = savedJobs.includes(job.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group rounded-[28px] border border-slate-200/70 bg-white/80 p-6 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl dark:border-slate-800 dark:bg-slate-900/80"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src={job.logo} alt={`${job.company} logo`} className="h-12 w-12 rounded-2xl object-cover" />
          <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{job.company}</p>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{job.title}</h3>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleSavedJob(job.id)}
          className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-brand-50 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300"
          aria-label={isSaved ? 'Remove from saved jobs' : 'Save job'}
        >
          <FiBookmark className={isSaved ? 'fill-current text-brand-600' : ''} />
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-950/60 dark:text-brand-300">{job.remote}</span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">{job.employmentType}</span>
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
        <div className="flex items-center gap-2"><FiMapPin /> {job.location}</div>
        <div className="flex items-center gap-2"><FiBriefcase /> {job.salary}</div>
        <div className="flex items-center gap-2"><FiClock /> {job.postedAt}</div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">{skill}</span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <Link to={`/jobs/${job.id}`} className="text-sm font-semibold text-brand-600 transition group-hover:translate-x-1 dark:text-brand-300">
          View details <FiArrowRight className="ml-1 inline" />
        </Link>
        <button
          type="button"
          onClick={() => applyToJob(job.id)}
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900"
        >
          Apply
        </button>
      </div>
    </motion.article>
  );
}
