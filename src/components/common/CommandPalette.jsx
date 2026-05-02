import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Command,
  Compass,
  Hash,
  Home,
  Layers,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  Moon,
  NotebookPen,
  Repeat2,
  Search,
  Sparkles,
  Star,
  Sun,
  UserPlus,
  UserRound,
  Info,
  FlaskConical,
  PieChart,
} from 'lucide-react';
import clsx from 'clsx';

import { useAuth } from '../../hooks/useAuth.js';
import { useTheme } from '../../hooks/useTheme.js';
import { logout } from '../../store/slices/authSlice.js';
import { selectTopics } from '../../store/slices/dsaSlice.js';
import { setPaletteOpen, togglePalette } from '../../store/slices/uiSlice.js';
import DifficultyBadge from './DifficultyBadge.jsx';

const KIND_LABELS = {
  page: 'Pages',
  topic: 'Topics',
  question: 'Questions',
  action: 'Actions',
};

const kindIcon = {
  page: Compass,
  topic: Layers,
  question: Hash,
  action: Sparkles,
};

const isTypingTarget = (el) => {
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
};

// A fuzzy scorer that rewards earlier + contiguous matches. Good enough for
// palette-style prefix searches without pulling in Fuse.js.
function scoreMatch(hay, needle) {
  if (!needle) return 0;
  hay = hay.toLowerCase();
  needle = needle.toLowerCase();
  const idx = hay.indexOf(needle);
  if (idx === 0) return 1000; // prefix match — best
  if (idx > 0) return 900 - idx; // earlier substring match wins
  // fallback: all characters in order
  let h = 0;
  let matched = 0;
  for (const ch of needle) {
    const found = hay.indexOf(ch, h);
    if (found < 0) return -1;
    matched += 1;
    h = found + 1;
  }
  return 500 - (h - matched); // tighter cluster = higher score
}

export default function CommandPalette() {
  const open = useSelector((s) => s.ui.paletteOpen);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { mode, toggle: toggleTheme } = useTheme();
  const topics = useSelector(selectTopics);
  const flat = useSelector((s) => s.dsa.flat);

  const setOpen = (v) => dispatch(setPaletteOpen(Boolean(v)));

  // Global keyboard shortcut: Ctrl/Cmd+K (and `/` when not already typing).
  useEffect(() => {
    const handler = (e) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dispatch(togglePalette());
        return;
      }
      if (!open && e.key === '/' && !isTypingTarget(e.target)) {
        e.preventDefault();
        dispatch(setPaletteOpen(true));
      }
      if (open && e.key === 'Escape') dispatch(setPaletteOpen(false));
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, dispatch]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      // Focus the input after the enter animation settles.
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const items = useMemo(() => {
    const pages = [
      { kind: 'page', id: '/', label: 'Home', hint: 'Landing page', icon: Home },
      { kind: 'page', id: '/about', label: 'About us', hint: 'Company', icon: Info },
      { kind: 'page', id: '/contact', label: 'Contact us', hint: 'Company', icon: Mail },
    ];
    if (isAuthenticated) {
      pages.push(
        { kind: 'page', id: '/app/dashboard', label: 'Dashboard', hint: 'Workspace', icon: LayoutDashboard },
        { kind: 'page', id: '/app/progress', label: 'Progress', hint: 'Analytics', icon: PieChart },
        { kind: 'page', id: '/app/revision', label: 'Revision', hint: 'Spaced repetition', icon: Repeat2 },
        { kind: 'page', id: '/app/test', label: 'Test', hint: 'Custom mock set', icon: FlaskConical },
        { kind: 'page', id: '/app/starred', label: 'Starred', hint: 'Bookmarks', icon: Star },
        { kind: 'page', id: '/app/profile', label: 'Profile', hint: 'Account', icon: UserRound }
      );
    } else {
      pages.push(
        { kind: 'page', id: '/login', label: 'Login', hint: 'Sign in', icon: LogIn },
        { kind: 'page', id: '/signup', label: 'Sign up', hint: 'Create account', icon: UserPlus }
      );
    }

    const topicItems = topics.map((t) => ({
      kind: 'topic',
      id: `/app/topics/${encodeURIComponent(t.name)}`,
      label: t.name,
      hint: `${t.questionCount} questions`,
      requiresAuth: true,
    }));

    const questionItems = flat.map((q) => ({
      kind: 'question',
      id: `/app/topics/${encodeURIComponent(q.topic)}`,
      label: q.name,
      hint: `${q.topic} • ${q.pattern}`,
      difficulty: q.difficulty,
      externalLink: q.link,
      requiresAuth: true,
    }));

    const actions = [
      {
        kind: 'action',
        id: 'toggle-theme',
        label: mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        hint: 'Appearance',
        icon: mode === 'dark' ? Sun : Moon,
        run: () => toggleTheme(),
      },
    ];
    if (isAuthenticated) {
      actions.push({
        kind: 'action',
        id: 'logout',
        label: 'Logout',
        hint: 'End session',
        icon: LogOut,
        run: () => {
          dispatch(logout());
          navigate('/login');
        },
      });
    }

    return [...pages, ...topicItems, ...questionItems, ...actions];
  }, [topics, flat, isAuthenticated, mode, dispatch, navigate, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim();
    if (!q) {
      // Empty query → show a curated set so the palette feels useful on first open.
      return items
        .filter((it) => it.kind !== 'question')
        .slice(0, 20);
    }
    return items
      .map((it) => {
        const score = Math.max(
          scoreMatch(it.label, q),
          it.hint ? scoreMatch(it.hint, q) - 50 : -Infinity
        );
        return { it, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 30)
      .map((x) => x.it);
  }, [items, query]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-idx="${selected}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [selected, open, filtered.length]);

  const onSelect = (item) => {
    if (!item) return;
    setOpen(false);
    if (item.kind === 'action') {
      item.run?.();
      return;
    }
    if (item.requiresAuth && !isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(item.id);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onSelect(filtered[selected]);
    }
  };

  // Group items by kind for the section headers.
  const groups = useMemo(() => {
    const map = new Map();
    filtered.forEach((it) => {
      const key = it.kind;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(it);
    });
    return map;
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-start justify-items-center p-4 pt-[10vh] bg-ink-950/60 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-label="Command palette"
            className="surface w-full max-w-xl overflow-hidden !p-0"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-ink-200/70 px-4 py-3 dark:border-white/10">
              <Search className="size-4 text-ink-400" />
              <input
                ref={inputRef}
                className="flex-1 bg-transparent text-base outline-none placeholder:text-ink-400"
                placeholder="Search pages, topics, questions…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
              />
              <kbd className="chip !py-0.5 !text-[10px]">esc</kbd>
            </div>

            <div
              ref={listRef}
              className="scrollbar-thin max-h-[60vh] overflow-y-auto py-2"
            >
              {filtered.length === 0 ? (
                <div className="grid place-items-center gap-2 p-10 text-center">
                  <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                    <NotebookPen className="size-5" />
                  </div>
                  <div className="heading text-sm font-semibold">No matches</div>
                  <div className="text-xs text-ink-500 dark:text-ink-400">
                    Try a different keyword, or pick a topic like “arrays”.
                  </div>
                </div>
              ) : (
                Array.from(groups.entries()).map(([kind, list]) => {
                  const startIdx = filtered.indexOf(list[0]);
                  return (
                    <div key={kind} className="mb-1">
                      <div className="px-4 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-ink-400 dark:text-ink-500">
                        {KIND_LABELS[kind]}
                      </div>
                      {list.map((it, j) => {
                        const globalIdx = startIdx + j;
                        const Icon = it.icon || kindIcon[it.kind] || Hash;
                        const active = globalIdx === selected;
                        return (
                          <button
                            key={`${it.kind}-${it.id}-${j}`}
                            data-idx={globalIdx}
                            onMouseEnter={() => setSelected(globalIdx)}
                            onClick={() => onSelect(it)}
                            className={clsx(
                              'flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition',
                              active
                                ? 'bg-brand-500/10 text-ink-900 dark:text-ink-50'
                                : 'text-ink-700 hover:bg-ink-100/60 dark:text-ink-200 dark:hover:bg-white/5'
                            )}
                          >
                            <div
                              className={clsx(
                                'grid size-8 place-items-center rounded-lg transition',
                                active
                                  ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white'
                                  : 'bg-ink-100 text-ink-500 dark:bg-white/5 dark:text-ink-300'
                              )}
                            >
                              <Icon className="size-4" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-medium">{it.label}</div>
                              {it.hint && (
                                <div className="truncate text-xs text-ink-500 dark:text-ink-400">
                                  {it.hint}
                                </div>
                              )}
                            </div>
                            {it.kind === 'question' && it.difficulty && (
                              <DifficultyBadge level={it.difficulty} />
                            )}
                            {active && (
                              <ArrowRight className="size-4 text-brand-500" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-ink-200/70 px-4 py-2 text-xs text-ink-500 dark:border-white/10 dark:text-ink-400">
              <div className="flex items-center gap-1.5">
                <Command className="size-3.5" />
                <span>Command palette</span>
              </div>
              <div className="flex items-center gap-3">
                <span><kbd className="chip !py-0.5 !text-[10px]">↑</kbd><kbd className="chip !ml-1 !py-0.5 !text-[10px]">↓</kbd> navigate</span>
                <span><kbd className="chip !py-0.5 !text-[10px]">↵</kbd> open</span>
                <span className="hidden sm:inline"><kbd className="chip !py-0.5 !text-[10px]">ctrl</kbd><kbd className="chip !ml-1 !py-0.5 !text-[10px]">k</kbd></span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
