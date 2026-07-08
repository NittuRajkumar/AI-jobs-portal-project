import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookmark, FiShare2, FiMapPin, FiBriefcase, FiClock, FiArrowRight } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import JobCard from '../components/JobCard';

export default function JobDetailsPage() {
  const { id } = useParams();
  const { jobs, savedJobs, toggleSavedJob, applyToJob } = useAppContext();
  const job = jobs.find((item) => item.id === id);

  if (!job) {
    return <div className="mx-auto max-w-7xl px-4 py-20 text-center text-slate-600 dark:text-slate-400">Job not found.</div>;
  }

  const similarJobs = jobs.filter((item) => item.category === job.category && item.id !== job.id).slice(0, 3);
  const isSaved = savedJobs.includes(job.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="rounded-[36px] border border-slate-200/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex items-center gap-4">
            <img src={job.logo} alt={`${job.company} logo`} className="h-16 w-16 rounded-3xl object-cover" />
            <div>
              <p className="text-sm font-medium text-brand-600 dark:text-brand-300">{job.company}</p>
              <h1 className="mt-1 text-3xl font-semibold text-slate-900 dark:text-white">{job.title}</h1>
              <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-600 dark:bg-brand-950/70 dark:text-brand-300">{job.remote}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">{job.employmentType}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => toggleSavedJob(job.id)} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300">
              <FiBookmark className={`mr-2 inline ${isSaved ? 'fill-current text-brand-600' : ''}`} /> {isSaved ? 'Saved' : 'Save'}
            </button>
            <button type="button" onClick={() => navigator.share?.({ title: job.title, text: job.description, url: window.location.href })} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-300">
              <FiShare2 className="mr-2 inline" /> Share
            </button>
            <button type="button" onClick={() => applyToJob(job.id)} className="rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900">Apply now</button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <section className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">About the role</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400">{job.description}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Responsibilities</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {job.responsibilities.map((item) => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">Qualifications</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {job.qualifications.map((item) => <li key={item}>• {item}</li>)}
                  </ul>
                </div>
              </div>
            </section>

            <section className="mt-6 rounded-[28px] border border-slate-200 bg-white/70 p-6 dark:border-slate-800 dark:bg-slate-950/70">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Benefits</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.benefits.map((benefit) => <span key={benefit} className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-300">{benefit}</span>)}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/70">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Job details</h2>
              <div className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2"><FiMapPin /> {job.location}</div>
                <div className="flex items-center gap-2"><FiBriefcase /> {job.salary}</div>
                <div className="flex items-center gap-2"><FiClock /> Posted {job.postedAt}</div>
              </div>
              <div className="mt-6">
                <h3 className="font-semibold text-slate-900 dark:text-white">Required skills</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {job.skills.map((skill) => <span key={skill} className="rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm dark:bg-slate-900 dark:text-slate-300">{skill}</span>)}
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white/70 p-6 dark:border-slate-800 dark:bg-slate-950/70">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">About {job.company}</h2>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">A leading company building thoughtful tools and products for modern professionals and teams.</p>
            </div>
          </aside>
        </div>
      </motion.div>

      <section className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Similar jobs</h2>
          <Link to="/jobs" className="text-sm font-medium text-brand-600 dark:text-brand-300">Browse all <FiArrowRight className="ml-1 inline" /></Link>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {similarJobs.map((item) => <JobCard key={item.id} job={item} />)}
        </div>
      </section>
    </div>
  );
}
