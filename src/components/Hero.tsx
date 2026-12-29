import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Printer } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Hero() {
  const { personal, heroImage, heroFacts } = resumeData;
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="home" className="pt-12 sm:pt-16 lg:pt-20 pb-0">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 tracking-wide mb-4">
              {personal.location}
              <span className="mx-2 text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                ·
              </span>
              Open to Research, QA &amp; RevOps Roles
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-zinc-950 dark:text-zinc-50 text-balance">
              {personal.name}
            </h1>

            <p className="mt-4 text-base sm:text-lg font-medium text-blue-600 dark:text-blue-400 leading-snug max-w-2xl">
              {personal.headline}
            </p>

            <p className="mt-5 text-base sm:text-[1.06rem] leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-xl">
              {personal.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 no-print">
              <a
                href="#experience"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Experience</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 bg-white dark:bg-[#11161f] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                <span>Print Resume</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <a
                href={`mailto:${personal.email}`}
                className="hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
              >
                {personal.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="no-print inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
              <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                ·
              </span>
              <a
                href={personal.phoneHref}
                className="font-mono text-[13px] tabular-nums hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
              >
                {personal.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#11161f]">
              {!imageError ? (
                <img
                  src={heroImage.src}
                  alt={heroImage.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-100 via-zinc-50 to-blue-50 dark:from-[#11161f] dark:via-[#0d121a] dark:to-blue-950/30">
                  <span className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                    {personal.initials}
                  </span>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    Market Intelligence · QA · CRM Governance
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 sm:mt-16 border-y border-zinc-200 dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
          {heroFacts.map((fact) => (
            <div key={fact.label} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {fact.label}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-100 tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
