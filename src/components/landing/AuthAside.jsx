import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const stats = [
  { k: '15k+', label: 'Questions indexed' },
  { k: '96%', label: 'Would recommend' },
  { k: '3d', label: 'Smart revision window' },
];

// A classy, calm aside for login / signup screens. No canvas — pure CSS +
// Framer Motion. Gradient wash, a testimonial card, and three lightweight
// stats. Deliberately restrained to keep the form the focal point.
export default function AuthAside({ accent = 'brand' }) {
  const gradient =
    accent === 'accent'
      ? 'from-accent-500/35 via-brand-500/15 to-transparent'
      : 'from-brand-500/35 via-accent-500/15 to-transparent';

  return (
    <div className="relative hidden h-full w-full overflow-hidden lg:block">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="absolute inset-0 bg-grid-dark [background-size:48px_48px] opacity-30" />

      {/* Floating blurred blobs */}
      <motion.div
        className="absolute -left-16 top-10 size-64 rounded-full bg-brand-500/40 blur-[100px]"
        animate={{ x: [0, 20, 0], y: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-10 bottom-20 size-80 rounded-full bg-accent-500/40 blur-[120px]"
        animate={{ x: [0, -16, 0], y: [0, -12, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative flex h-full flex-col justify-between p-10">
        <div className="flex items-center gap-2 text-white">
          <div className="grid size-9 place-items-center rounded-xl bg-white/10 font-bold backdrop-blur-md ring-1 ring-white/20">
            A
          </div>
          <div className="heading text-base font-semibold">Algo</div>
        </div>

        <motion.div
          className="max-w-md rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Quote className="size-6 text-white/70" />
          <p className="mt-3 text-lg leading-relaxed text-white">
            “The 3-day revision loop is the difference between patterns you recognise and patterns
            you <em>remember</em>. Everything else is just noise.”
          </p>
          <div className="mt-4 flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-accent-500 font-semibold text-white">
              R
            </div>
            <div>
              <div className="heading text-sm font-semibold text-white">Riya Kapoor</div>
              <div className="text-xs text-white/60">SDE II, ex-intern @ Google</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 text-white">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              className="rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
            >
              <div className="heading text-xl font-bold">{s.k}</div>
              <div className="mt-0.5 text-xs text-white/70">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
