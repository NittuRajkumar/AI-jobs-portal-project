import { useMemo, useState } from 'react';
import { FiFilter, FiSearch } from 'react-icons/fi';
import { useAppContext } from '../context/AppContext';
import JobCard from '../components/JobCard';
import type { FilterState } from '../types';

const initialFilters: FilterState = {
  search: '',
  location: '',
  salary: '',
  experience: '',
  company: '',
  employmentType: '',
  remote: '',
  category: '',
};

const pageSize = 6;

export default function JobsPage() {
  const { jobs } = useAppContext();
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [sortBy, setSortBy] = useState('latest');
  const [page, setPage] = useState(1);

  const filteredJobs = useMemo(() => {
    const normalized = jobs.filter((job) => {
      const searchMatches = `${job.title} ${job.company} ${job.category} ${job.skills.join(' ')}`.toLowerCase().includes(filters.search.toLowerCase());
      const locationMatches = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
      const salaryMatches = !filters.salary || parseInt(job.salary.split('$')[1].split('k')[0], 10) >= Number(filters.salary);
      const experienceMatches = !filters.experience || job.experience.includes(filters.experience);
      const companyMatches = !filters.company || job.company.toLowerCase() === filters.company.toLowerCase();
      const employmentTypeMatches = !filters.employmentType || job.employmentType === filters.employmentType;
      const remoteMatches = !filters.remote || job.remote === filters.remote;
      const categoryMatches = !filters.category || job.category === filters.category;
      return searchMatches && locationMatches && salaryMatches && experienceMatches && companyMatches && employmentTypeMatches && remoteMatches && categoryMatches;
    });

    const sorted = [...normalized].sort((a, b) => {
      switch (sortBy) {
        case 'highest-salary':
          return Number(b.salary.replace(/[^0-9]/g, '')) - Number(a.salary.replace(/[^0-9]/g, ''));
        case 'az':
          return a.title.localeCompare(b.title);
        default:
          return Number(new Date(b.postedDate).getTime()) - Number(new Date(a.postedDate).getTime());
      }
    });

    return sorted;
  }, [filters, jobs, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize));
  const pagedJobs = filteredJobs.slice((page - 1) * pageSize, page * pageSize);

  const clearFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-slate-200/70 bg-white/70 p-6 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-brand-600 dark:text-brand-300">Search opportunities</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Find your next role</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              <FiSearch />
              <input value={filters.search} onChange={(event) => { setFilters((prev) => ({ ...prev, search: event.target.value })); setPage(1); }} placeholder="Search jobs" className="bg-transparent outline-none" />
            </label>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              <option value="latest">Latest</option>
              <option value="highest-salary">Highest Salary</option>
              <option value="az">A-Z</option>
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Location', key: 'location', options: ['Mountain View, CA', 'Seattle, WA', 'San Francisco, CA', 'Austin, TX', 'Bengaluru, India', 'Remote, US'] },
            { label: 'Company', key: 'company', options: ['Google', 'Microsoft', 'Amazon', 'OpenAI', 'Adobe', 'Infosys', 'TCS', 'Wipro', 'Deloitte', 'Accenture'] },
            { label: 'Employment Type', key: 'employmentType', options: ['Full-time', 'Part-time', 'Contract', 'Internship'] },
            { label: 'Remote', key: 'remote', options: ['Remote', 'Hybrid', 'On-site'] },
          ].map((filter) => (
            <label key={filter.key} className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              {filter.label}
              <select value={filters[filter.key as keyof FilterState] as string} onChange={(event) => { setFilters((prev) => ({ ...prev, [filter.key]: event.target.value })); setPage(1); }} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                <option value="">Any</option>
                {filter.options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
          ))}
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            Experience
            <select value={filters.experience} onChange={(event) => { setFilters((prev) => ({ ...prev, experience: event.target.value })); setPage(1); }} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              <option value="">Any</option>
              <option value="0-2">0-2 years</option>
              <option value="2+">2+ years</option>
              <option value="3+">3+ years</option>
              <option value="4+">4+ years</option>
              <option value="5+">5+ years</option>
              <option value="6+">6+ years</option>
              <option value="7+">7+ years</option>
              <option value="8+">8+ years</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            Salary (min)
            <select value={filters.salary} onChange={(event) => { setFilters((prev) => ({ ...prev, salary: event.target.value })); setPage(1); }} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              <option value="">Any</option>
              <option value="70">$70k+</option>
              <option value="90">$90k+</option>
              <option value="120">$120k+</option>
              <option value="150">$150k+</option>
              <option value="180">$180k+</option>
            </select>
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            Category
            <select value={filters.category} onChange={(event) => { setFilters((prev) => ({ ...prev, category: event.target.value })); setPage(1); }} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
              <option value="">Any</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="AI">AI</option>
              <option value="Data">Data</option>
              <option value="Product">Product</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"><FiFilter /> {filteredJobs.length} matches</div>
          <button onClick={clearFilters} className="text-sm font-medium text-brand-600 dark:text-brand-300">Clear filters</button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {pagedJobs.length > 0 ? pagedJobs.map((job) => <JobCard key={job.id} job={job} />) : <div className="col-span-full rounded-[28px] border border-dashed border-slate-300 bg-white/70 p-10 text-center text-slate-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-400">No jobs match your current filters.</div>}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <button onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium disabled:opacity-50">Previous</button>
        <div className="text-sm text-slate-600 dark:text-slate-400">Page {page} of {totalPages}</div>
        <button onClick={() => setPage((current) => Math.min(totalPages, current + 1))} disabled={page === totalPages} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}
