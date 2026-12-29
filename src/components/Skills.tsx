import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { resumeData } from '../data/resumeData';

export default function Skills() {
  const { skills } = resumeData;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const filteredGroups = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return skills
      .filter((group) => selectedCategory === 'all' || group.id === selectedCategory)
      .map((group) => {
        if (!normalized) return group;

        const categoryMatches =
          group.category.toLowerCase().includes(normalized) ||
          group.description.toLowerCase().includes(normalized);

        const matchedItems = group.items.filter(
          (item) =>
            item.name.toLowerCase().includes(normalized) ||
            item.roles?.some((r) => r.toLowerCase().includes(normalized)),
        );

        if (categoryMatches) return group;
        return { ...group, items: matchedItems };
      })
      .filter((group) => group.items.length > 0);
  }, [query, selectedCategory, skills]);

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Skills &amp; Platforms
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Core competencies mapped to real experience
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Filter by domain or search for a specific tool such as Salesforce, CapIQ, ZoomInfo, or Apollo.io.
            </p>
          </div>

          <div className="w-full lg:w-72 relative no-print">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills or tools..."
              aria-label="Search skills or tools"
              className="w-full pl-10 pr-9 py-2.5 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#121822] text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="flex flex-wrap items-center gap-1.5 pb-6 mb-8 border-b border-zinc-200 dark:border-zinc-800 no-print"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-950 dark:hover:text-zinc-100'
            }`}
          >
            All Categories
          </button>

          {skills.map((group) => {
            const active = selectedCategory === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(group.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        {filteredGroups.length === 0 ? (
          <div className="py-12 text-center rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No skills or tools match &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => (
              <article
                key={group.id}
                className="flex flex-col p-6 rounded-2xl bg-white dark:bg-[#121822] border border-zinc-200 dark:border-zinc-800 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {group.category}
                  </h3>
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 whitespace-nowrap shrink-0">
                    {group.focusLabel}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {group.description}
                </p>

                <ul className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="py-2.5 flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">
                        {item.name}
                      </span>
                      {item.roles && item.roles.length > 0 && (
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-500 text-right shrink-0">
                          {item.roles.join(', ')}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
