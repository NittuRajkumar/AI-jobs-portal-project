import type { ReactNode } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(79,70,229,0.16),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(6,182,212,0.15),_transparent_32%)] text-slate-900 transition-colors dark:text-white">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
