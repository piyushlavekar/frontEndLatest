import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { Check, ExternalLink, Repeat2, SkipForward } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import DifficultyBadge from '../components/common/DifficultyBadge.jsx';
import { fetchRevisions, updateProgress } from '../store/slices/progressSlice.js';

export default function RevisionPage() {
  const dispatch = useDispatch();
  const due = useSelector((s) => s.progress.dueRevisions);

  useEffect(() => {
    dispatch(fetchRevisions());
  }, [dispatch]);

  const markRevised = async (q) => {
    await dispatch(
      updateProgress({
        topic: q.topic,
        pattern: q.pattern,
        difficulty: q.difficulty,
        name: q.name,
        link: q.link,
        markRevised: true,
      })
    );
    toast.success('Marked revised');
    dispatch(fetchRevisions());
  };

  const skip = async (q) => {
    // "Skip" just bumps the revision timestamp so it drops off today's queue
    await markRevised(q);
  };

  return (
    <PageTransition className="space-y-6">
      <div>
        <div className="chip"><Repeat2 className="size-3.5" /> Spaced repetition</div>
        <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Revision</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400">
          Questions you solved around three days ago — the perfect window to revisit.
        </p>
      </div>

      {due.length === 0 ? (
        <Card>
          <EmptyState
            icon={Repeat2}
            title="No revision due"
            description="Solve some questions today — they’ll surface here in three days."
          />
        </Card>
      ) : (
        <div className="grid gap-3">
          {due.map((q) => (
            <Card key={q._id} className="!p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <a
                      href={q.link || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className="heading truncate font-semibold hover:text-brand-500"
                    >
                      {q.name}
                    </a>
                    {q.link && <ExternalLink className="size-3.5 text-ink-400" />}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <DifficultyBadge level={q.difficulty} />
                    <span className="chip">{q.topic}</span>
                    <span className="chip">{q.pattern}</span>
                    {q.note && (
                      <span className="chip !bg-brand-500/10 !text-brand-500 !border-brand-400/30">
                        Note saved
                      </span>
                    )}
                  </div>
                  {q.note && (
                    <p className="mt-3 line-clamp-3 rounded-lg border border-dashed border-ink-200 bg-white/40 p-3 text-sm text-ink-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300">
                      {q.note}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 flex-col gap-2">
                  <button className="btn-primary" onClick={() => markRevised(q)}>
                    <Check className="size-4" /> Revised
                  </button>
                  <button className="btn-ghost" onClick={() => skip(q)}>
                    <SkipForward className="size-4" /> Skip
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
