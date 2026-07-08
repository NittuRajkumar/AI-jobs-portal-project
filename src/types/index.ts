export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  salary: string;
  experience: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  remote: 'Remote' | 'Hybrid' | 'On-site';
  category: string;
  skills: string[];
  postedAt: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  postedDate: string;
  applicationLink: string;
}

export interface FilterState {
  search: string;
  location: string;
  salary: string;
  experience: string;
  company: string;
  employmentType: string;
  remote: string;
  category: string;
}

export interface AppContextType {
  jobs: Job[];
  savedJobs: string[];
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  toggleSavedJob: (arg0: string) => void;
  applyToJob: (arg0: string) => void;
  isLoading: boolean;
}
