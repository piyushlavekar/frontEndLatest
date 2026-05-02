import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, Clock, PieChart as PieIcon } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import AnimatedCounter from '../components/common/AnimatedCounter.jsx';
import ProgressBar from '../components/common/Progress.jsx';
import SolvedPie from '../components/charts/SolvedPie.jsx';
import TopicBars from '../components/charts/TopicBars.jsx';
import DifficultyBars from '../components/charts/DifficultyBars.jsx';
import { fetchStats } from '../store/slices/progressSlice.js';
import { useTheme } from '../hooks/useTheme.js';
import { formatDuration } from '../utils/formatDuration.js';

export default function ProgressPage() {
  const dispatch = useDispatch();
  const stats = useSelector((s) => s.progress.stats);
  const { isDark } = useTheme();
  const [showPie, setShowPie] = useState(false);

  useEffect(() => {
    dispatch(fetchStats());
  }, [dispatch]);

  const total = stats?.total || 0;
  const solved = stats?.solved || 0;
  const topicsWithTime = (stats?.topics || []).filter((t) => t.avgTimeMs != null);
  const fastest = topicsWithTime.length
    ? topicsWithTime.reduce((a, b) => (a.avgTimeMs < b.avgTimeMs ? a : b))
    : null;
  const slowest = topicsWithTime.length
    ? topicsWithTime.reduce((a, b) => (a.avgTimeMs > b.avgTimeMs ? a : b))
    : null;

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="chip"><BarChart3 className="size-3.5" /> Analytics</div>
          <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Progress</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400">
            Topic coverage, difficulty spread, and how fast you’re solving.
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowPie((v) => !v)}>
          <PieIcon className="size-4" /> {showPie ? 'Hide' : 'Show'} overall pie
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="heading text-lg font-semibold">Topic-wise progress</div>
          <div className="text-sm text-ink-500 dark:text-ink-400">Hover a bar for details.</div>
          <div className="mt-4">
            <TopicBars topics={stats?.topics || []} isDark={isDark} />
          </div>
        </Card>

        <Card>
          <div className="heading text-lg font-semibold">Totals</div>
          <div className="mt-3 space-y-3">
            <div className="surface-glass p-4">
              <div className="text-xs text-ink-500 dark:text-ink-400">Solved</div>
              <div className="heading text-3xl font-bold"><AnimatedCounter value={solved} /></div>
              <div className="mt-2">
                <ProgressBar value={solved} max={total || 1} />
              </div>
              <div className="mt-1 text-xs text-ink-500 dark:text-ink-400">
                out of <AnimatedCounter value={total} /> total
              </div>
            </div>
            <DifficultyBars difficulty={stats?.difficulty} isDark={isDark} />
          </div>
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card tilt hoverGlow>
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
              Overall avg time
            </div>
            <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
              <Clock className="size-4" />
            </div>
          </div>
          <div className="heading mt-3 text-4xl font-bold">
            {formatDuration(stats?.overallAvgTimeMs)}
          </div>
          <div className="mt-1 text-xs text-ink-500 dark:text-ink-400">
            across {stats?.timedSolves || 0} timed solves
          </div>
        </Card>

        <Card tilt hoverGlow>
          <div className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
            Fastest topic
          </div>
          <div className="heading mt-3 text-2xl font-bold">
            {fastest?.name || '—'}
          </div>
          <div className="mt-1 text-sm text-emerald-500">
            {fastest ? `~${formatDuration(fastest.avgTimeMs)} avg` : 'No timed solves yet'}
          </div>
        </Card>

        <Card tilt hoverGlow>
          <div className="text-xs font-medium uppercase tracking-wide text-ink-500 dark:text-ink-400">
            Slowest topic
          </div>
          <div className="heading mt-3 text-2xl font-bold">
            {slowest?.name || '—'}
          </div>
          <div className="mt-1 text-sm text-rose-500">
            {slowest ? `~${formatDuration(slowest.avgTimeMs)} avg` : 'No timed solves yet'}
          </div>
        </Card>
      </div>

      <AnimatePresence>
        {showPie && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            <Card>
              <div className="heading text-lg font-semibold">Overall distribution</div>
              <div className="text-sm text-ink-500 dark:text-ink-400">
                Solved vs. unsolved across the entire catalog.
              </div>
              <div className="mt-2">
                <SolvedPie solved={solved} total={total} isDark={isDark} />
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <Card>
        <div className="flex items-end justify-between">
          <div>
            <div className="heading text-lg font-semibold">Topics breakdown</div>
            <div className="mt-1 text-sm text-ink-500 dark:text-ink-400">
              Progress and average solve time per topic.
            </div>
          </div>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(stats?.topics || []).map((t) => (
            <div key={t.name} className="surface-glass p-4">
              <div className="flex items-center justify-between">
                <div className="heading font-semibold">{t.name}</div>
                <div className="text-xs text-ink-500 dark:text-ink-400">
                  {t.solved}/{t.total}
                </div>
              </div>
              <div className="mt-2"><ProgressBar value={t.solved} max={t.total || 1} /></div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-ink-500 dark:text-ink-400">
                  <Clock className="size-3" />
                  avg solve
                </span>
                <span className={t.avgTimeMs != null ? 'heading font-semibold' : 'text-ink-400'}>
                  {t.avgTimeMs != null ? formatDuration(t.avgTimeMs) : 'no data'}
                  {t.avgTimeMs != null && (
                    <span className="ml-1 text-ink-400">({t.timedSolves})</span>
                  )}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageTransition>
  );
}
