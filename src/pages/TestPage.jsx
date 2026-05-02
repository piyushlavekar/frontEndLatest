import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import { FlaskConical, Play, RotateCcw, Trophy } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import Button from '../components/common/Button.jsx';
import QuestionRow from '../components/common/QuestionRow.jsx';
import { selectTopics } from '../store/slices/dsaSlice.js';
import { generateTestReq } from '../services/progressService.js';

const DIFFS = ['easy', 'medium', 'hard'];

export default function TestPage() {
  const topics = useSelector(selectTopics);
  const [selected, setSelected] = useState(new Set());
  const [difficulties, setDifficulties] = useState(new Set(DIFFS));
  const [count, setCount] = useState(10);
  const [test, setTest] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggle = (setter, collection, value) => {
    setter((prev) => {
      const next = new Set(prev);
      next.has(value) ? next.delete(value) : next.add(value);
      return next;
    });
  };

  const start = async () => {
    if (selected.size === 0) {
      toast.error('Pick at least one topic');
      return;
    }
    setLoading(true);
    try {
      const { questions } = await generateTestReq({
        topics: Array.from(selected),
        difficulties: Array.from(difficulties),
        count,
      });
      if (!questions?.length) {
        toast.error('No matching questions found');
      } else {
        setTest(questions);
        toast.success(`${questions.length} questions queued up`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not generate test');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => setTest([]);

  const solvedCount = useSelector(
    (s) => test.filter((q) => s.progress.byKey[q.questionKey]?.solved).length
  );

  if (test.length > 0) {
    return (
      <PageTransition className="space-y-5">
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="chip"><Trophy className="size-3.5" /> Mock set</div>
            <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Your test</h1>
            <p className="text-sm text-ink-500 dark:text-ink-400">
              Solved: {solvedCount} / {test.length}. Mark each problem as you go — progress syncs to your account.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={reset}><RotateCcw className="size-4" /> New test</Button>
          </div>
        </div>
        <Card>
          <div className="grid gap-2">
            {test.map((q) => (
              <QuestionRow key={q.questionKey} {...q} />
            ))}
          </div>
        </Card>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="space-y-6">
      <div>
        <div className="chip"><FlaskConical className="size-3.5" /> Custom test</div>
        <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Generate a test</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400">
          Pick topics, difficulty, and a count — we’ll randomize the rest.
        </p>
      </div>

      <Card>
        <div className="heading text-lg font-semibold">Topics</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((t) => {
            const active = selected.has(t.name);
            return (
              <button
                key={t.name}
                onClick={() => toggle(setSelected, selected, t.name)}
                className={`chip !cursor-pointer ${active ? '!bg-brand-500/15 !text-brand-500 !border-brand-400/40' : ''}`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <div className="heading text-lg font-semibold">Difficulty</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {DIFFS.map((d) => {
            const active = difficulties.has(d);
            return (
              <button
                key={d}
                onClick={() => toggle(setDifficulties, difficulties, d)}
                className={`chip !cursor-pointer ${active ? '!bg-brand-500/15 !text-brand-500 !border-brand-400/40' : ''}`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="heading text-lg font-semibold">Count</div>
            <div className="text-sm text-ink-500 dark:text-ink-400">Between 1 and 50.</div>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={1}
              max={50}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-52 accent-brand-500"
            />
            <div className="heading w-12 text-right text-xl font-bold">{count}</div>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button className="!px-5 !py-3" disabled={loading} onClick={start}>
          <Play className="size-4" /> {loading ? 'Generating…' : 'Start test'}
        </Button>
      </div>
    </PageTransition>
  );
}
