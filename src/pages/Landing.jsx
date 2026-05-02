import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, CheckCircle2, LineChart, Sparkles, Star } from 'lucide-react';
import MockupPreview from '../components/landing/MockupPreview.jsx';
import ThemeToggle from '../components/common/ThemeToggle.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import { useAuth } from '../hooks/useAuth.js';

const features = [
  { icon: CheckCircle2, title: 'Solve + Track', desc: 'Mark solved, star favorites, jot notes — all synced to your account.' },
  { icon: LineChart, title: 'Analytics', desc: 'Animated topic and difficulty charts that update as you grind.' },
  { icon: Brain, title: 'Smart Revision', desc: 'Questions solved 3 days ago resurface automatically for spaced recall.' },
  { icon: Sparkles, title: 'Custom Tests', desc: 'Pick topics, pick a count, and get a randomized mock set instantly.' },
];

export default function Landing() {
  const nav = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <PageTransition className="min-h-screen overflow-hidden">
      <header className="sticky top-0 z-20 border-b border-ink-200/60 bg-white/50 backdrop-blur-xl dark:border-white/5 dark:bg-ink-950/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 font-bold text-white shadow-glow">
              A
            </div>
            <div className="heading text-base font-semibold">Algo</div>
          </Link>
          <nav className="hidden items-center gap-6 text-sm text-ink-600 dark:text-ink-300 md:flex">
            <a href="#features" className="hover:text-brand-500">Features</a>
            <Link to="/about" className="hover:text-brand-500">About</Link>
            <Link to="/contact" className="hover:text-brand-500">Contact</Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated ? (
              <Link to="/app/dashboard" className="btn-primary">
                Open app <ArrowRight className="size-4" />
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-ghost hidden sm:inline-flex">Login</Link>
                <Link to="/signup" className="btn-primary">
                  Get started <ArrowRight className="size-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <motion.span
            className="chip"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Star className="size-3.5" /> Built for serious interview prep
          </motion.span>
          <motion.h1
            className="heading mt-4 text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
          >
            Track every DSA question.{' '}
            <span className="bg-gradient-to-br from-brand-500 to-accent-500 bg-clip-text text-transparent">
              Remember every pattern.
            </span>
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-base text-ink-500 dark:text-ink-300"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            A premium, opinionated DSA tracker. Topic → pattern → question — with stars, notes,
            smart revision, and custom tests. No clutter. No distractions.
          </motion.p>
          <motion.div
            className="mt-7 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <button
              className="btn-primary !px-5 !py-3"
              onClick={() => nav(isAuthenticated ? '/app/dashboard' : '/signup')}
            >
              Start tracking <ArrowRight className="size-4" />
            </button>
            <Link to="/login" className="btn-outline !px-5 !py-3">
              I already have an account
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative h-[420px] sm:h-[480px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          <MockupPreview className="absolute inset-0 flex items-center justify-center" />
        </motion.div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 pb-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <div className="chip">Features</div>
            <h2 className="heading mt-2 text-2xl font-semibold sm:text-3xl">
              Everything you need to grind, nothing you don’t
            </h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="surface p-5"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                <f.icon className="size-5" />
              </div>
              <div className="heading mt-4 font-semibold">{f.title}</div>
              <div className="mt-1 text-sm text-ink-500 dark:text-ink-400">{f.desc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-ink-200/60 py-8 dark:border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-ink-500 dark:text-ink-400 sm:flex-row">
          <div>© {new Date().getFullYear()} Algo — Crafted with React, Framer Motion & coffee.</div>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-brand-500">About</Link>
            <Link to="/contact" className="hover:text-brand-500">Contact</Link>
            <Link to="/login" className="hover:text-brand-500">Login</Link>
          </div>
        </div>
      </footer>
    </PageTransition>
  );
}
