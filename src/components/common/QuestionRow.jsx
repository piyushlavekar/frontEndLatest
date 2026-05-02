import { useState } from 'react';
import { Check, Circle, Clock, ExternalLink, NotebookPen, Star, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import clsx from 'clsx';

import DifficultyBadge from './DifficultyBadge.jsx';
import { selectProgressFor, updateProgress } from '../../store/slices/progressSlice.js';
import { formatDuration } from '../../utils/formatDuration.js';

export default function QuestionRow({ topic, pattern, difficulty, name, link, className }) {
  const dispatch = useDispatch();
  const meta = { topic, pattern, difficulty, name, link };
  const progress = useSelector(selectProgressFor(meta));
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState(progress?.note || '');

  const toggle = (patch) => dispatch(updateProgress({ ...meta, ...patch }));

  // First click of the link starts the timer. We intentionally don't await —
  // the link navigates in a new tab so the fetch completes in the background.
  const handleOpen = () => {
    if (!progress?.openedAt && !progress?.solved) {
      dispatch(updateProgress({ ...meta, opened: true }));
    }
  };

  return (
    <>
      <motion.div
        layout
        className={clsx(
          'group flex items-center gap-3 rounded-xl border border-ink-200 bg-white/60 px-3 py-2.5 transition hover:border-brand-400/40 hover:shadow-sm dark:border-white/5 dark:bg-white/[0.03]',
          className
        )}
      >
        <button
          aria-label={progress?.solved ? 'Mark unsolved' : 'Mark solved'}
          onClick={() => {
            toggle({ solved: !progress?.solved });
            toast.success(progress?.solved ? 'Marked unsolved' : 'Nice — marked as solved');
          }}
          className={clsx(
            'grid size-7 place-items-center rounded-full border transition',
            progress?.solved
              ? 'border-emerald-400 bg-emerald-400/20 text-emerald-500'
              : 'border-ink-300 text-ink-400 hover:border-brand-400 hover:text-brand-500 dark:border-white/10'
          )}
        >
          {progress?.solved ? <Check className="size-4" /> : <Circle className="size-4" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <a
              href={link || '#'}
              target="_blank"
              rel="noreferrer"
              onClick={handleOpen}
              onAuxClick={handleOpen}
              className="truncate text-sm font-medium hover:text-brand-500"
            >
              {name}
            </a>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                onClick={handleOpen}
                className="opacity-0 transition group-hover:opacity-60"
              >
                <ExternalLink className="size-3.5" />
              </a>
            )}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-2">
            <DifficultyBadge level={difficulty} />
            <span className="chip">{pattern}</span>
            {progress?.timeTakenMs != null && (
              <span
                className="chip !border-brand-400/30 !bg-brand-500/10 !text-brand-600 dark:!text-brand-300"
                title="Time from first open to mark solved"
              >
                <Clock className="size-3" /> {formatDuration(progress.timeTakenMs)}
              </span>
            )}
            {progress?.openedAt && !progress?.solved && (
              <span className="chip !border-amber-400/30 !bg-amber-400/10 !text-amber-600 dark:!text-amber-300">
                <Clock className="size-3" /> timing…
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            aria-label={progress?.starred ? 'Unstar' : 'Star'}
            onClick={() => toggle({ starred: !progress?.starred })}
            className={clsx(
              'grid size-8 place-items-center rounded-lg transition hover:bg-amber-400/10',
              progress?.starred ? 'text-amber-500' : 'text-ink-400'
            )}
          >
            <Star className={clsx('size-4', progress?.starred && 'fill-amber-500')} />
          </button>
          <button
            aria-label="Note"
            onClick={() => {
              setNote(progress?.note || '');
              setNoteOpen(true);
            }}
            className={clsx(
              'grid size-8 place-items-center rounded-lg transition hover:bg-brand-400/10',
              progress?.note ? 'text-brand-500' : 'text-ink-400'
            )}
          >
            <NotebookPen className="size-4" />
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {noteOpen && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-ink-950/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNoteOpen(false)}
          >
            <motion.div
              className="surface w-full max-w-lg p-5"
              initial={{ y: 16, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wide text-ink-500 dark:text-ink-400">Note</div>
                  <div className="heading text-base font-semibold">{name}</div>
                </div>
                <button
                  className="btn-ghost !rounded-full !p-2"
                  onClick={() => setNoteOpen(false)}
                >
                  <X className="size-4" />
                </button>
              </div>
              <textarea
                rows={6}
                className="input !py-3"
                placeholder="Jot down your approach, edge cases, follow-ups…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
              <div className="mt-3 flex justify-end gap-2">
                <button className="btn-outline" onClick={() => setNoteOpen(false)}>
                  Cancel
                </button>
                <button
                  className="btn-primary"
                  onClick={() => {
                    toggle({ note });
                    setNoteOpen(false);
                    toast.success('Note saved');
                  }}
                >
                  Save note
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
