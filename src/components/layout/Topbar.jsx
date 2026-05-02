import { Home, LogOut, Menu, PanelLeftOpen, Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { logout } from '../../store/slices/authSlice.js';
import { setPaletteOpen, toggleSidebar } from '../../store/slices/uiSlice.js';
import ThemeToggle from '../common/ThemeToggle.jsx';

export default function Topbar({ onMenu }) {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const nav = useNavigate();
  const sidebarOpen = useSelector((s) => s.ui.sidebarOpen);

  return (
    <header className="sticky top-0 z-20 border-b border-ink-200/70 bg-white/60 backdrop-blur-xl dark:border-white/5 dark:bg-ink-950/50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        <div className="flex items-center gap-2">
          {/* Mobile menu */}
          <button className="btn-ghost !rounded-full !p-2 lg:hidden" onClick={onMenu} aria-label="Open menu">
            <Menu className="size-4" />
          </button>
          {/* Desktop: reopen button when sidebar is closed */}
          {!sidebarOpen && (
            <button
              className="btn-ghost !rounded-full !p-2 hidden lg:inline-flex"
              onClick={() => dispatch(toggleSidebar())}
              aria-label="Open sidebar"
              title="Open sidebar"
            >
              <PanelLeftOpen className="size-4" />
            </button>
          )}

          <div>
            <div className="text-xs text-ink-500 dark:text-ink-400">Welcome back</div>
            <div className="heading text-sm font-semibold">{user?.name || 'Developer'}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(setPaletteOpen(true))}
            className="btn-ghost hidden items-center gap-2 !px-3 sm:inline-flex"
            title="Open command palette (Ctrl+K)"
          >
            <Search className="size-4" />
            <span className="text-xs text-ink-500 dark:text-ink-400">Search…</span>
            <span className="ml-1 inline-flex items-center gap-1">
              <kbd className="chip !py-0.5 !text-[10px]">ctrl</kbd>
              <kbd className="chip !py-0.5 !text-[10px]">k</kbd>
            </span>
          </button>
          <Link to="/" className="btn-ghost" title="Back to home">
            <Home className="size-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <ThemeToggle />
          <button
            onClick={() => {
              dispatch(logout());
              nav('/login');
            }}
            className="btn-ghost"
          >
            <LogOut className="size-4" /> <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
