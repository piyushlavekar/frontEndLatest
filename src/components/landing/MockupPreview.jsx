import { motion } from 'framer-motion';
import { CheckCircle2, Flame, Star, TrendingUp } from 'lucide-react';

const bars = [
  { label: 'Arrays', pct: 82 },
  { label: 'Strings', pct: 64 },
  { label: 'Trees', pct: 58 },
  { label: 'Graphs', pct: 41 },
  { label: 'DP', pct: 27 },
];

// An elegant, CSS-only landing preview: a glassy dashboard mockup with a
// subtle 3D tilt and floating accent cards. Deliberately restrained — no
// canvas, no noise.
export default function MockupPreview({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* Soft ambient gradient glow */}
      <div className="absolute -inset-10 -z-10">
        <div className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/25 blur-[120px]" />
        <div className="absolute left-1/3 top-2/3 size-[300px] rounded-full bg-accent-500/25 blur-[120px]" />
      </div>

      <motion.div
        className="relative mx-auto w-full max-w-lg"
        initial={{ opacity: 0, y: 24, rotateX: 18, rotateY: -8 }}
        animate={{ opacity: 1, y: 0, rotateX: 8, rotateY: -6 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
      >
        <div className="surface relative overflow-hidden !p-0">
          {/* Window chrome */}
          <div className="flex items-center gap-2 border-b border-ink-200/70 bg-white/40 px-4 py-2.5 dark:border-white/5 dark:bg-white/[0.03]">
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
            <div className="ml-3 text-xs text-ink-500 dark:text-ink-400">algo / dashboard</div>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-5">
            <div className="space-y-3 sm:col-span-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
                    Topic coverage
                  </div>
                  <div className="heading text-lg font-semibold">This week</div>
                </div>
                <div className="chip !border-emerald-400/30 !bg-emerald-400/10 !text-emerald-600 dark:!text-emerald-300">
                  <TrendingUp className="size-3" /> +14%
                </div>
              </div>

              <div className="space-y-2.5">
                {bars.map((b, i) => (
                  <div key={b.label}>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-ink-500 dark:text-ink-400">{b.label}</span>
                      <span className="text-ink-700 dark:text-ink-100">{b.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-200/60 dark:bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${b.pct}%` }}
                        transition={{ duration: 1.1, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 sm:col-span-2">
              <div className="surface-glass relative overflow-hidden p-4">
                <div className="text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  Solved
                </div>
                <div className="heading mt-1 text-3xl font-bold">248</div>
                <div className="mt-1 text-xs text-ink-500 dark:text-ink-400">of 300 total</div>
                <svg viewBox="0 0 36 36" className="absolute -right-3 -top-3 size-20 rotate-[-90deg]">
                  <circle cx="18" cy="18" r="14" className="stroke-ink-200 dark:stroke-white/10" strokeWidth="3" fill="none" />
                  <motion.circle
                    cx="18" cy="18" r="14"
                    stroke="url(#ringGrad)" strokeWidth="3" fill="none" strokeLinecap="round"
                    strokeDasharray="88"
                    initial={{ strokeDashoffset: 88 }}
                    animate={{ strokeDashoffset: 88 - (88 * 0.82) }}
                    transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <defs>
                    <linearGradient id="ringGrad" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0" stopColor="#3b63ff" />
                      <stop offset="1" stopColor="#7c5cff" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="surface-glass p-4">
                <div className="text-[11px] uppercase tracking-wider text-ink-500 dark:text-ink-400">
                  Due revision
                </div>
                <div className="heading mt-1 text-lg font-semibold">Longest Substring…</div>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-ink-500 dark:text-ink-400">
                  <span className="badge-medium">medium</span>
                  <span>•</span>
                  <span>solved 3d ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating micro-cards */}
      <motion.div
        className="surface absolute -left-6 top-6 hidden items-center gap-2.5 !p-3 sm:flex"
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        style={{ boxShadow: '0 20px 40px -24px rgba(10,15,40,0.45)' }}
      >
        <div className="grid size-9 place-items-center rounded-xl bg-emerald-400/15 text-emerald-500">
          <CheckCircle2 className="size-4" />
        </div>
        <div>
          <div className="text-xs text-ink-500 dark:text-ink-400">Solved</div>
          <div className="heading text-sm font-semibold">3Sum</div>
        </div>
      </motion.div>

      <motion.div
        className="surface absolute -right-4 top-24 hidden items-center gap-2.5 !p-3 sm:flex"
        initial={{ opacity: 0, x: 20, y: -10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
      >
        <div className="grid size-9 place-items-center rounded-xl bg-amber-400/15 text-amber-500">
          <Star className="size-4 fill-amber-500" />
        </div>
        <div>
          <div className="text-xs text-ink-500 dark:text-ink-400">Starred</div>
          <div className="heading text-sm font-semibold">42 problems</div>
        </div>
      </motion.div>

      <motion.div
        className="surface absolute -bottom-4 left-4 hidden items-center gap-2.5 !p-3 sm:flex"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7 }}
      >
        <div className="grid size-9 place-items-center rounded-xl bg-rose-400/15 text-rose-500">
          <Flame className="size-4" />
        </div>
        <div>
          <div className="text-xs text-ink-500 dark:text-ink-400">Streak</div>
          <div className="heading text-sm font-semibold">12 days</div>
        </div>
      </motion.div>
    </div>
  );
}
