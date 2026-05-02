import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Filter, Search } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import QuestionRow from '../components/common/QuestionRow.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import ProgressBar from '../components/common/Progress.jsx';
import { selectTopicDetail } from '../store/slices/dsaSlice.js';
import { buildKey } from '../utils/questionKey.js';

const DIFFS = ['easy', 'medium', 'hard'];

export default function TopicView() {
  const { topicName } = useParams();
  const topic = useSelector(selectTopicDetail(decodeURIComponent(topicName || '')));
  const byKey = useSelector((s) => s.progress.byKey);

  const [query, setQuery] = useState('');
  const [diffFilter, setDiffFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // all | solved | unsolved | starred

  const rows = useMemo(() => {
    if (!topic) return [];
    const out = [];
    for (const pattern of topic.patterns) {
      for (const diff of DIFFS) {
        for (const entry of pattern.questions[diff] || []) {
          const q = entry.question || entry;
          out.push({
            topic: topic.name,
            pattern: pattern.name,
            difficulty: diff,
            name: q.name,
            link: q.link,
          });
        }
      }
    }
    return out;
  }, [topic]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (diffFilter !== 'all' && r.difficulty !== diffFilter) return false;
      if (query && !r.name.toLowerCase().includes(query.toLowerCase())) return false;
      const prog = byKey[buildKey(r)];
      if (statusFilter === 'solved' && !prog?.solved) return false;
      if (statusFilter === 'unsolved' && prog?.solved) return false;
      if (statusFilter === 'starred' && !prog?.starred) return false;
      return true;
    });
  }, [rows, query, diffFilter, statusFilter, byKey]);

  const totalInTopic = rows.length;
  const solvedInTopic = rows.filter((r) => byKey[buildKey(r)]?.solved).length;

  if (!topic) {
    return (
      <PageTransition>
        <EmptyState title="Topic not found" description="Head back and pick another.">
          <Link to="/app/dashboard" className="btn-primary mt-3">Back to dashboard</Link>
        </EmptyState>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="space-y-5">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <Link to="/app/dashboard" className="chip"><ArrowLeft className="size-3.5" /> Dashboard</Link>
          <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">{topic.name}</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400">
            {topic.patterns.length} patterns • {totalInTopic} questions
          </p>
        </div>
        <div className="w-full sm:w-80">
          <div className="mb-1.5 flex items-center justify-between text-xs text-ink-500 dark:text-ink-400">
            <span>Progress</span>
            <span>{solvedInTopic} / {totalInTopic}</span>
          </div>
          <ProgressBar value={solvedInTopic} max={totalInTopic || 1} />
        </div>
      </div>

      <Card>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
            <input
              className="input !pl-9"
              placeholder="Search questions in this topic…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="size-4 text-ink-400" />
            {['all', ...DIFFS].map((d) => (
              <button
                key={d}
                className={`chip !cursor-pointer ${diffFilter === d ? '!bg-brand-500/15 !text-brand-500 !border-brand-400/40' : ''}`}
                onClick={() => setDiffFilter(d)}
              >
                {d}
              </button>
            ))}
            <span className="mx-2 h-4 w-px bg-ink-200 dark:bg-white/10" />
            {['all', 'solved', 'unsolved', 'starred'].map((s) => (
              <button
                key={s}
                className={`chip !cursor-pointer ${statusFilter === s ? '!bg-brand-500/15 !text-brand-500 !border-brand-400/40' : ''}`}
                onClick={() => setStatusFilter(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="space-y-5">
        {topic.patterns.map((p) => {
          const patternRows = filtered.filter((r) => r.pattern === p.name);
          if (patternRows.length === 0) return null;
          return (
            <Card key={p.name}>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="heading font-semibold">{p.name}</div>
                  <div className="text-xs text-ink-500 dark:text-ink-400">{patternRows.length} visible</div>
                </div>
              </div>
              <div className="grid gap-2">
                {patternRows.map((r) => (
                  <QuestionRow key={buildKey(r)} {...r} />
                ))}
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card>
            <EmptyState title="Nothing matches" description="Try clearing the filters." />
          </Card>
        )}
      </div>
    </PageTransition>
  );
}
