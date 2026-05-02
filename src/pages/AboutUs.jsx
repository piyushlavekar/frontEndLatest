import { motion } from 'framer-motion';
import { Compass, Heart, Rocket, ShieldCheck, Sparkles, Users } from 'lucide-react';
import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import PublicTopbar from '../components/layout/PublicTopbar.jsx';
import PublicFooter from '../components/layout/PublicFooter.jsx';

const values = [
  {
    icon: Compass,
    title: 'Focused by design',
    desc: 'Not a social network. Not a feed. A tool for one person — you — to get ready.',
  },
  {
    icon: Rocket,
    title: 'Progress you can feel',
    desc: 'Animated analytics, streaks, and a revision loop that makes practice stick.',
  },
  {
    icon: ShieldCheck,
    title: 'Your data, your control',
    desc: 'Progress stored privately on your account. Zero tracking pixels. Zero dark patterns.',
  },
  {
    icon: Heart,
    title: 'Crafted, not assembled',
    desc: 'Every animation, curve, and color chosen on purpose. No stock UI kit.',
  },
];

const team = [
  { name: 'Piyush Lavekar', role: 'Founder & Engineer', initials: 'PL' },
  { name: 'Riya Kapoor', role: 'Design Lead', initials: 'RK' },
  { name: 'Arjun Mehta', role: 'Frontend Engineer', initials: 'AM' },
  { name: 'Sana Qureshi', role: 'Backend Engineer', initials: 'SQ' },
];

export default function AboutUs() {
  return (
    <PageTransition className="min-h-screen">
      <PublicTopbar />

      <section className="relative mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-64 max-w-4xl bg-radial-brand blur-2xl" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="chip"><Users className="size-3.5" /> About us</div>
          <h1 className="heading mt-3 text-4xl font-bold leading-tight sm:text-5xl">
            Built by engineers who remember the grind.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-500 dark:text-ink-300">
            Algo started as a weekend spreadsheet — a way to track which DSA patterns we actually
            remembered versus the ones we only <em>recognised</em>. It grew into the tracker we
            wished existed during our own interview prep.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <Card tilt hoverGlow className="h-full">
                <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                  <v.icon className="size-5" />
                </div>
                <div className="heading mt-3 font-semibold">{v.title}</div>
                <div className="mt-1 text-sm text-ink-500 dark:text-ink-400">{v.desc}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="mb-6">
          <div className="chip"><Sparkles className="size-3.5" /> Our story</div>
          <h2 className="heading mt-2 text-2xl font-semibold sm:text-3xl">A product for one job, done well</h2>
        </div>
        <div className="surface p-7">
          <p className="text-base leading-relaxed text-ink-600 dark:text-ink-300">
            Between us, our team has interviewed at more than a dozen product companies — and
            helped hundreds of juniors prep for theirs. We kept seeing the same pattern: people
            solving 300 questions, then blanking on number 17 a week later. The fix wasn’t more
            problems — it was <strong>spaced revisit</strong>, <strong>topic focus</strong>, and
            <strong> honest analytics</strong>. That’s Algo in three words.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-600 dark:text-ink-300">
            We ship slowly, test rigorously, and refuse to bolt on features that don’t make you
            better. If that matches how you think about your own craft, welcome home.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-6">
          <div className="chip"><Users className="size-3.5" /> Team</div>
          <h2 className="heading mt-2 text-2xl font-semibold sm:text-3xl">The humans behind it</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="surface-glass p-5 text-center"
            >
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-accent-500 font-bold text-white shadow-glow">
                {p.initials}
              </div>
              <div className="heading mt-3 font-semibold">{p.name}</div>
              <div className="text-xs text-ink-500 dark:text-ink-400">{p.role}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <PublicFooter />
    </PageTransition>
  );
}
