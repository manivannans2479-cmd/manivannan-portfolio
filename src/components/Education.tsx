import { resumeData } from '../data/resumeData';

export default function Education() {
  const { education, languages } = resumeData;

  return (
    <section
      id="education"
      className="py-20 sm:py-24 bg-zinc-100/70 dark:bg-[#0e131b] border-y border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Education &amp; Languages
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
            Academic foundation and communication
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item) => (
            <article
              key={item.degree}
              className="p-7 sm:p-8 rounded-2xl bg-white dark:bg-[#121822] border border-zinc-200 dark:border-zinc-800"
            >
              <p className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                Class of {item.year}
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                {item.degree}
              </h3>
              <p className="mt-1.5 text-base text-zinc-600 dark:text-zinc-300">
                {item.institution}
              </p>

              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex items-baseline justify-between gap-4">
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  Aggregate Score
                </span>
                <span className="font-mono text-base font-semibold text-zinc-950 dark:text-zinc-100 tabular-nums">
                  {item.score}
                </span>
              </div>
            </article>
          ))}

          <article className="p-7 sm:p-8 rounded-2xl bg-white dark:bg-[#121822] border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Multilingual Communication
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Languages Known
              </h3>
              <p className="mt-1.5 text-sm sm:text-[0.95rem] leading-relaxed text-zinc-600 dark:text-zinc-400">
                Comfortable collaborating with cross-functional teams, stakeholders, and international clients.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-x-3 gap-y-2 text-base font-medium text-zinc-950 dark:text-zinc-100">
              {languages.map((lang, idx) => (
                <span key={lang} className="inline-flex items-center gap-3">
                  <span>{lang}</span>
                  {idx < languages.length - 1 && (
                    <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </article>
        </div>

        <p className="mt-8 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-3xl leading-relaxed">
          Note on resume accuracy: Standalone Projects and Certifications are omitted because none are listed in the source resume. Key operational contributions across MarketStar, Finquest, and Demand NXT are detailed in the{' '}
          <a
            href="#experience"
            className="text-zinc-800 dark:text-zinc-200 underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            Experience section
          </a>
          .
        </p>
      </div>
    </section>
  );
}
