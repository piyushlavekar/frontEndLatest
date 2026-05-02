import { Link } from 'react-router-dom';

export default function PublicFooter() {
  return (
    <footer className="border-t border-ink-200/60 py-8 dark:border-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-ink-500 dark:text-ink-400 sm:flex-row">
        <div>© {new Date().getFullYear()} Algo — Crafted with React & Framer Motion.</div>
        <div className="flex gap-4">
          <Link to="/" className="hover:text-brand-500">Home</Link>
          <Link to="/about" className="hover:text-brand-500">About</Link>
          <Link to="/contact" className="hover:text-brand-500">Contact</Link>
          <Link to="/login" className="hover:text-brand-500">Login</Link>
        </div>
      </div>
    </footer>
  );
}
