import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import JobCard from '../components/JobCard';

export default function SavedJobsPage() {
  const { jobs, savedJobs } = useAppContext();
  const saved = jobs.filter((job) => savedJobs.includes(job.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-brand-600 dark:text-brand-300">Saved opportunities</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Your bookmarked roles</h1>
          </div>
          <Link to="/jobs" className="text-sm font-medium text-brand-600 dark:text-brand-300">Browse jobs</Link>
        </div>
        {saved.length > 0 ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {saved.map((job) => <JobCard key={job.id} job={job} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-slate-50/80 p-10 text-center text-slate-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-400">
            No saved jobs yet. Start bookmarking opportunities you love.
          </div>
        )}
      </div>
    </div>
  );
}
