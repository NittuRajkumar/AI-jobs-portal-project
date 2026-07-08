import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { AppContextType, Job } from '../types';
import jobsData from '../data/jobs';

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [jobs] = useState<Job[]>(jobsData);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isLoading, setIsLoading] = useState(false);

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'));
  };

  const toggleSavedJob = (jobId: string) => {
    setSavedJobs((current) => (current.includes(jobId) ? current.filter((id) => id !== jobId) : [...current, jobId]));
  };

  const applyToJob = (jobId: string) => {
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      window.alert(`Application started for job ${jobId}`);
    }, 800);
  };

  const value = useMemo<AppContextType>(
    () => ({
      jobs,
      savedJobs,
      theme,
      toggleTheme,
      toggleSavedJob,
      applyToJob,
      isLoading,
    }),
    [jobs, savedJobs, theme, isLoading],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
