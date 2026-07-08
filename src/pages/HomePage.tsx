import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiSearch, FiTrendingUp, FiUsers, FiBriefcase, FiShield } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import JobCard from '../components/JobCard';

const featuredCompanies = ['Google', 'Microsoft', 'OpenAI', 'Amazon', 'Adobe'];
const categories = ['Engineering', 'Design', 'AI', 'Data', 'Product'];

export default function HomePage() {
  const { jobs } = useAppContext();
  const featuredJobs = jobs.slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-[36px] border border-white/50 bg-white/70 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-600 dark:border-brand-900 dark:bg-brand-950/70 dark:text-brand-300">
              Curated AI roles for ambitious builders
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Find your next role at the world&apos;s most exciting AI companies.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
              Discover thoughtful roles, modern teams, and premium opportunities tailored for product, design, and engineering talent.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/jobs" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900">
                Explore jobs <FiArrowRight className="ml-2" />
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 font-medium text-slate-700 transition hover:border-brand-500 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200">
                Learn more
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-2"><FiTrendingUp /> 1.2k+ weekly applications</span>
              <span className="flex items-center gap-2"><FiUsers /> 230+ partner companies</span>
            </div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[30px] border border-slate-200/70 bg-gradient-to-br from-brand-500/20 to-cyan-400/20 p-6 dark:border-slate-700">
            <div className="rounded-[24px] border border-white/60 bg-white/90 p-5 shadow-lg backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <FiSearch className="text-brand-600" />
                <input className="w-full bg-transparent outline-none" placeholder="Search product, design, AI roles" />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Open roles</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">40+</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
                  <p className="text-sm text-slate-500">Remote ready</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">70%</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[30px] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Featured companies</h2>
            <Link to="/jobs" className="text-sm font-medium text-brand-600 dark:text-brand-300">See all</Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {featuredCompanies.map((company) => (
              <div key={company} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-300">
                {company}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[30px] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Popular categories</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {categories.map((category) => (
              <span key={category} className="rounded-full border border-slate-200 px-3 py-2 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300">{category}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12 rounded-[30px] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-brand-600 dark:text-brand-300">Why AI Jobs</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Built for modern talent</h2>
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { icon: <FiBriefcase />, title: 'Curated opportunities', text: 'Only premium roles from leading AI organizations.' },
            { icon: <FiShield />, title: 'Trustworthy teams', text: 'Comprehensive company and role transparency.' },
            { icon: <FiTrendingUp />, title: 'Fast-moving growth', text: 'Embark on product and career journeys with momentum.' },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="inline-flex rounded-2xl bg-white p-3 text-brand-600 shadow-sm dark:bg-slate-900 dark:text-brand-300">{item.icon}</div>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Featured jobs</h2>
          <Link to="/jobs" className="text-sm font-medium text-brand-600 dark:text-brand-300">View all</Link>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
    </div>
  );
}
