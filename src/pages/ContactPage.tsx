import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError('Please fill out every field.');
      setSent(false);
      return;
    }
    setError(null);
    setSent(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[36px] border border-slate-200/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <p className="text-sm font-medium text-brand-600 dark:text-brand-300">Contact us</p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Let’s build the future of hiring together.</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Reach out for partnerships, product questions, or support.</p>
          <div className="mt-8 space-y-4 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-3"><FiMail /> hello@aijobs.com</div>
            <div className="flex items-center gap-3"><FiPhone /> +1 (555) 014-2048</div>
            <div className="flex items-center gap-3"><FiMapPin /> 240 Market Street, San Francisco</div>
          </div>
        </div>

        <div className="rounded-[36px] border border-slate-200/70 bg-white/80 p-8 shadow-soft backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/80">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Name
              <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950/70" />
            </label>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
              <input type="email" value={form.email} onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))} className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950/70" />
            </label>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Message
              <textarea value={form.message} onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))} className="mt-2 min-h-[140px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950/70" />
            </label>
            {error && <p className="text-sm text-rose-500">{error}</p>}
            {sent && <p className="text-sm text-emerald-500">Thanks! Your message is ready to be delivered.</p>}
            <button type="submit" className="inline-flex items-center rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900">
              <FiSend className="mr-2" /> Send message
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
