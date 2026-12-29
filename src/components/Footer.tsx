import { ArrowUp } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        <p>
          &copy; {year} {resumeData.personal.name}
          <span className="mx-2 text-zinc-300 dark:text-zinc-700" aria-hidden="true">
            ·
          </span>
          {resumeData.personal.location}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href="#about" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Skills
          </a>
          <a href="#education" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Education
          </a>
          <a href="#contact" className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors">
            Contact
          </a>
          <a
            href="#home"
            className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
