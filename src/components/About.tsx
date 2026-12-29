import { useState } from 'react';
import { resumeData } from '../data/resumeData';

export default function About() {
  const { summary, pillars, aboutImage } = resumeData;
  const [imageError, setImageError] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                About
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Analytical rigor meets quality governance and CRM execution
              </h2>
            </div>

            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#11161f]">
              {!imageError ? (
                <img
                  src={aboutImage.src}
                  alt={aboutImage.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center bg-gradient-to-br from-zinc-100 to-zinc-200/70 dark:from-[#11161f] dark:to-[#171e2b]">
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    Research · Quality Assurance · Revenue Operations
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between">
            <p className="text-base sm:text-[1.06rem] leading-[1.75] text-zinc-600 dark:text-zinc-300 max-w-2xl">
              {summary}
            </p>

            <div className="mt-10 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums">
                      {pillar.index}.
                    </span>
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="sm:col-span-8">
                    <p className="text-sm sm:text-[0.95rem] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.description}
                    </p>
                    <p className="mt-2 text-xs font-medium text-zinc-500 dark:text-zinc-500">
                      Applied in: {pillar.evidence}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
