import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle.jsx';
import { useAuth } from '../../hooks/useAuth.js';

export default function PublicTopbar() {
  const { isAuthenticated } = useAuth();
  return (
    <header className="sticky top-0 z-20 border-b border-ink-200/60 bg-white/50 backdrop-blur-xl dark:border-white/5 dark:bg-ink-950/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 font-bold text-white shadow-glow">
            A
          </div>
          <div className="heading text-base font-semibold">Algo</div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-ink-600 dark:text-ink-300 md:flex">
          <Link to="/" className="hover:text-brand-500">Home</Link>
          <Link to="/about" className="hover:text-brand-500">About</Link>
          <Link to="/contact" className="hover:text-brand-500">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/" className="btn-ghost md:hidden" aria-label="Home">
            <Home className="size-4" />
          </Link>
          <ThemeToggle />
          {isAuthenticated ? (
            <Link to="/app/dashboard" className="btn-primary">Open app</Link>
          ) : (
            <Link to="/login" className="btn-primary">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}
