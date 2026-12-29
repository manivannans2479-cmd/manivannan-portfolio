import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Experience() {
  const { experience } = resumeData;
  const [selectedCompany, setSelectedCompany] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(['marketstar']);

  const companyTabs = [
    { id: 'all', label: 'All Roles' },
    ...experience.map((job) => ({ id: job.id, label: job.company.split(' ')[0] === 'Demand' ? 'Demand NXT' : job.company })),
  ];

  const visibleJobs =
    selectedCompany === 'all'
      ? experience
      : experience.filter((job) => job.id === selectedCompany);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allVisibleExpanded = visibleJobs.every((job) => expandedIds.includes(job.id));

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(visibleJobs.map((job) => job.id));
    }
  };

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-zinc-100/70 dark:bg-[#0e131b] border-y border-zinc-200/80 dark:border-zinc-800/80"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Experience
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Career progression &amp; operational responsibilities
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 no-print">
            <div
              role="tablist"
              aria-label="Filter experience by organization"
              className="inline-flex items-center p-1 rounded-lg bg-zinc-200/75 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
            >
              {companyTabs.map((tab) => {
                const active = selectedCompany === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedCompany(tab.id);
                      if (tab.id !== 'all') {
                        setExpandedIds((prev) =>
                          prev.includes(tab.id) ? prev : [...prev, tab.id],
                        );
                      }
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-[#1a2230] text-zinc-950 dark:text-zinc-50 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {visibleJobs.length > 1 && (
              <button
                type="button"
                onClick={toggleExpandAll}
                className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2 py-1.5"
              >
                {allVisibleExpanded ? 'Collapse all' : 'Expand all'}
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5">
          {visibleJobs.map((job) => {
            const isExpanded = expandedIds.includes(job.id);
            const totalBullets =
              (job.highlights?.length ?? 0) +
              (job.subRoles?.reduce((sum, s) => sum + s.highlights.length, 0) ?? 0);

            return (
              <article
                key={job.id}
                className="rounded-2xl bg-white dark:bg-[#121822] border border-zinc-200 dark:border-zinc-800 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <div className="p-6 sm:p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                    <div className="lg:col-span-3 space-y-1">
                      <p className="font-mono text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 tabular-nums">
                        {job.period}
                      </p>
                      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-500">
                        {job.location}
                        {job.isCurrent && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-blue-600 dark:text-blue-400">
                              Current
                            </span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="lg:col-span-9">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                            {job.role}
                          </h3>
                          <p className="mt-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
                            {job.company}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExpand(job.id)}
                          aria-expanded={isExpanded}
                          className="no-print inline-flex items-center justify-center gap-1.5 self-start px-3.5 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? 'Hide details'
                              : `View ${totalBullets} responsibilities`}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>

                      <p className="mt-4 text-sm sm:text-[0.96rem] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-3xl">
                        {job.summary}
                      </p>

                      <p className="mt-4 text-xs sm:text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">
                          Platforms &amp; Focus:{' '}
                        </span>
                        {job.toolsUsed.join(' · ')}
                      </p>

                      {isExpanded && (
                        <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-8">
                          {job.highlights && (
                            <ul className="space-y-3 text-sm sm:text-[0.94rem] leading-relaxed text-zinc-700 dark:text-zinc-300">
                              {job.highlights.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.68em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-blue-600 dark:before:bg-blue-400"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}

                          {job.subRoles &&
                            job.subRoles.map((sub, idx) => (
                              <div
                                key={sub.id}
                                className={
                                  idx > 0
                                    ? 'pt-6 border-t border-dashed border-zinc-200 dark:border-zinc-800'
                                    : ''
                                }
                              >
                                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
                                  <h4 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-100">
                                    {sub.title}
                                  </h4>
                                  <span className="font-mono text-xs text-blue-600 dark:text-blue-400 tabular-nums whitespace-nowrap shrink-0">
                                    {sub.period}
                                  </span>
                                </div>
                                <ul className="space-y-3 text-sm sm:text-[0.94rem] leading-relaxed text-zinc-700 dark:text-zinc-300">
                                  {sub.highlights.map((item, i) => (
                                    <li
                                      key={i}
                                      className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.68em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-blue-600 dark:before:bg-blue-400"
                                    >
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
