import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Flame, Layers, ListTree, Star } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import AnimatedCounter from '../components/common/AnimatedCounter.jsx';
import ProgressBar from '../components/common/Progress.jsx';
import { selectTopics } from '../store/slices/dsaSlice.js';
import { fetchStats, fetchRevisions, selectSolvedCount } from '../store/slices/progressSlice.js';

const StatCard = ({ icon: Icon, label, value, sub, accent = 'from-brand-500 to-accent-500' }) => (
  <Card tilt hoverGlow className="relative overflow-hidden">
    <div className={`absolute -right-10 -top-10 size-32 rounded-full bg-gradient-to-br ${accent} opacity-20 blur-2xl`} />
    <div className="flex items-center justify-between">
      <div className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
        {label}
      </div>
      <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
        <Icon className="size-4" />
      </div>
    </div>
    <div className="mt-3 heading text-4xl font-bold">
      <AnimatedCounter value={value} />
    </div>
    {sub && <div className="mt-1 text-xs text-ink-500 dark:text-ink-400">{sub}</div>}
  </Card>
);

export default function Dashboard() {
  const dispatch = useDispatch();
  const topics = useSelector(selectTopics);
  const stats = useSelector((s) => s.progress.stats);
  const solved = useSelector(selectSolvedCount);
  const due = useSelector((s) => s.progress.dueRevisions);
  const starredCount = useSelector(
    (s) => Object.values(s.progress.byKey).filter((p) => p.starred).length
  );

  useEffect(() => {
    dispatch(fetchStats());
    dispatch(fetchRevisions());
  }, [dispatch]);

  const total = stats?.total || 0;

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="chip"><Flame className="size-3.5" /> Today</div>
          <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Your DSA cockpit</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400">
            Pick up where you left off — or let revision pick for you.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/app/progress" className="btn-outline">View analytics</Link>
          <Link to="/app/test" className="btn-primary">Start a test <ArrowRight className="size-4" /></Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={CheckCircle2} label="Solved" value={solved} sub={`${total} total questions`} />
        <StatCard icon={ListTree} label="Topics" value={topics.length} sub="curated DSA domains" />
        <StatCard icon={Star} label="Starred" value={starredCount} sub="marked for quick access" />
        <StatCard icon={Layers} label="Due revision" value={due.length} sub="solved 3 days ago" />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="heading text-lg font-semibold">Topics</div>
              <div className="text-sm text-ink-500 dark:text-ink-400">
                Click a topic to drill into patterns.
              </div>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {topics.map((t, i) => {
              const solvedInTopic =
                stats?.topics?.find((x) => x.name === t.name)?.solved || 0;
              const totalInTopic =
                stats?.topics?.find((x) => x.name === t.name)?.total || t.questionCount;
              return (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                >
                  <Link
                    to={`/app/topics/${encodeURIComponent(t.name)}`}
                    className="surface-glass block p-4 transition hover:-translate-y-0.5 hover:shadow-glow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="heading font-semibold">{t.name}</div>
                      <div className="text-xs text-ink-500 dark:text-ink-400">
                        {solvedInTopic}/{totalInTopic}
                      </div>
                    </div>
                    <div className="mt-3">
                      <ProgressBar value={solvedInTopic} max={totalInTopic || 1} />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-ink-500 dark:text-ink-400">
                      <span>{t.patternCount} patterns</span>
                      <span className="inline-flex items-center gap-1 text-brand-500">
                        Open <ArrowRight className="size-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </Card>

        <Card>
          <div className="heading text-lg font-semibold">Revision queue</div>
          <div className="mt-1 text-sm text-ink-500 dark:text-ink-400">
            Solved 3 days ago — resurface to keep them sticky.
          </div>
          <div className="mt-4 space-y-2">
            {due.slice(0, 5).map((q) => (
              <Link
                key={q._id}
                to="/app/revision"
                className="surface-glass flex items-center justify-between gap-3 p-3 text-sm hover:bg-white/60 dark:hover:bg-white/10"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{q.name}</div>
                  <div className="text-xs text-ink-500 dark:text-ink-400">{q.topic} • {q.pattern}</div>
                </div>
                <ArrowRight className="size-4 text-ink-400" />
              </Link>
            ))}
            {due.length === 0 && (
              <div className="rounded-xl border border-dashed border-ink-200 p-6 text-center text-sm text-ink-500 dark:border-white/10 dark:text-ink-400">
                You’re all caught up — solve something new.
              </div>
            )}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
