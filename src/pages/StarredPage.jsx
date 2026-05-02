import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Search, Star } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import QuestionRow from '../components/common/QuestionRow.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import { selectStarred } from '../store/slices/progressSlice.js';

const DIFFS = ['all', 'easy', 'medium', 'hard'];
const SORTS = [
  { k: 'recent', label: 'Recently starred' },
  { k: 'name', label: 'Name (A→Z)' },
  { k: 'topic', label: 'Topic' },
];

export default function StarredPage() {
  const starred = useSelector(selectStarred);
  const [diff, setDiff] = useState('all');
  const [sort, setSort] = useState('recent');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    let out = [...starred];
    if (diff !== 'all') out = out.filter((s) => s.difficulty === diff);
    if (query) out = out.filter((s) => s.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === 'recent')
      out.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'topic')
      out.sort((a, b) => a.topic.localeCompare(b.topic) || a.name.localeCompare(b.name));
    return out;
  }, [starred, diff, sort, query]);

  return (
    <PageTransition className="space-y-5">
      <div>
        <div className="chip"><Star className="size-3.5" /> Bookmarks</div>
        <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Starred</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400">
          Your quick-access shortlist. Sort, filter, and jump to links or notes.
        </p>
      </div>

      <Card>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
            <input
              className="input !pl-9"
              placeholder="Search your starred…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {DIFFS.map((d) => (
              <button
                key={d}
                onClick={() => setDiff(d)}
                className={`chip !cursor-pointer ${diff === d ? '!bg-brand-500/15 !text-brand-500 !border-brand-400/40' : ''}`}
              >
                {d}
              </button>
            ))}
            <span className="mx-2 h-4 w-px bg-ink-200 dark:bg-white/10" />
            <select
              className="input !w-auto !py-2 !px-3"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {SORTS.map((s) => (
                <option key={s.k} value={s.k}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {rows.length === 0 ? (
        <Card>
          <EmptyState
            icon={Star}
            title="No starred questions"
            description="Tap the star icon on any question to add it here."
          />
        </Card>
      ) : (
        <Card>
          <div className="grid gap-2">
            {rows.map((r) => (
              <QuestionRow
                key={r.questionKey}
                topic={r.topic}
                pattern={r.pattern}
                difficulty={r.difficulty}
                name={r.name}
                link={r.link}
              />
            ))}
          </div>
        </Card>
      )}
    </PageTransition>
  );
}
