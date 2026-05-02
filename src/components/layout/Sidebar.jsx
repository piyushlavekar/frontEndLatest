import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import {
  Home,
  LayoutDashboard,
  PieChart,
  Repeat2,
  FlaskConical,
  Star,
  UserRound,
  Info,
  Mail,
  X,
  PanelLeftClose,
} from 'lucide-react';
import clsx from 'clsx';

import { setSidebarOpen } from '../../store/slices/uiSlice.js';

const appItems = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/progress', label: 'Progress', icon: PieChart },
  { to: '/app/revision', label: 'Revision', icon: Repeat2 },
  { to: '/app/test', label: 'Test', icon: FlaskConical },
  { to: '/app/starred', label: 'Starred', icon: Star },
  { to: '/app/profile', label: 'Profile', icon: UserRound },
];

const publicItems = [
  { to: '/about', label: 'About us', icon: Info },
  { to: '/contact', label: 'Contact us', icon: Mail },
];

const Nav = ({ onNavigate, onCloseDesktop, showCloseDesktop }) => (
  <div className="flex h-full flex-col">
    <div className="flex items-center justify-between gap-2 px-4 py-4">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-2">
        <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 font-bold text-white shadow-glow">
          A
        </div>
        <div>
          <div className="heading text-sm font-semibold">Algo</div>
          <div className="text-xs text-ink-500 dark:text-ink-400">DSA Tracker</div>
        </div>
      </Link>
      {showCloseDesktop && (
        <button
          onClick={onCloseDesktop}
          aria-label="Close sidebar"
          className="btn-ghost !rounded-full !p-2"
          title="Collapse sidebar"
        >
          <PanelLeftClose className="size-4" />
        </button>
      )}
    </div>

    <nav className="flex flex-col gap-1 px-3">
      <NavLink
        to="/"
        end
        onClick={onNavigate}
        className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 transition hover:bg-ink-100/60 dark:text-ink-300 dark:hover:bg-white/5"
      >
        <Home className="size-4" />
        <span>Home</span>
        <span className="ml-auto text-[10px] uppercase tracking-wide text-ink-400 dark:text-ink-500">
          landing
        </span>
      </NavLink>

      <div className="mt-2 px-3 text-[10px] font-semibold uppercase tracking-wider text-ink-400 dark:text-ink-500">
        Workspace
      </div>
      {appItems.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            clsx(
              'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
              isActive
                ? 'bg-brand-500/10 text-brand-600 dark:text-brand-300'
                : 'text-ink-600 hover:bg-ink-100/60 dark:text-ink-300 dark:hover:bg-white/5'
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <motion.span
                  layoutId="side-indicator"
                  className="absolute inset-y-1 left-0 w-1 rounded-r-full bg-gradient-to-b from-brand-500 to-accent-500"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <it.icon className="size-4" />
              <span>{it.label}</span>
            </>
          )}
        </NavLink>
      ))}

      <div className="mt-3 px-3 text-[10px] font-semibold uppercase tracking-wider text-ink-400 dark:text-ink-500">
        Company
      </div>
      {publicItems.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          onClick={onNavigate}
          className={({ isActive }) =>
            clsx(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
              isActive
                ? 'bg-brand-500/10 text-brand-600 dark:text-brand-300'
                : 'text-ink-600 hover:bg-ink-100/60 dark:text-ink-300 dark:hover:bg-white/5'
            )
          }
        >
          <it.icon className="size-4" />
          <span>{it.label}</span>
        </NavLink>
      ))}
    </nav>

    <div className="mt-auto p-3">
      <div className="rounded-xl border border-ink-200 bg-white/50 p-3 text-xs text-ink-600 dark:border-white/10 dark:bg-white/5 dark:text-ink-300">
        <div className="font-semibold">Tip</div>
        Solve a question, then revisit it 3 days later — revision unlocks automatically.
      </div>
    </div>
  </div>
);

export default function Sidebar({ mobileOpen, onClose }) {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector((s) => s.ui.sidebarOpen);

  return (
    <>
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            key="desktop-sidebar"
            className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-ink-200 bg-white/70 backdrop-blur-xl dark:border-white/5 dark:bg-ink-950/60 lg:block"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
          >
            <Nav
              showCloseDesktop
              onCloseDesktop={() => dispatch(setSidebarOpen(false))}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-ink-200 bg-white dark:border-white/5 dark:bg-ink-950 lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            >
              <div className="flex items-center justify-end p-2">
                <button onClick={onClose} className="btn-ghost !rounded-full !p-2">
                  <X className="size-4" />
                </button>
              </div>
              <Nav onNavigate={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
