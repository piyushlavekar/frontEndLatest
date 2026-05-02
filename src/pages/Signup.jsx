import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { ArrowLeft, Home, UserPlus } from 'lucide-react';

import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import AuthAside from '../components/landing/AuthAside.jsx';
import PageTransition from '../components/common/PageTransition.jsx';
import ThemeToggle from '../components/common/ThemeToggle.jsx';
import { signup } from '../store/slices/authSlice.js';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await dispatch(signup(form)).unwrap();
      toast.success(`Welcome, ${res.user.name.split(' ')[0]}!`);
      nav('/app/dashboard', { replace: true });
    } catch (err) {
      toast.error(err || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="relative grid min-h-screen lg:grid-cols-2">
      <AuthAside accent="accent" />

      <div className="relative grid place-items-center p-6">
        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <Link to="/" className="btn-ghost !px-3">
            <ArrowLeft className="size-4" />
            <Home className="size-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <ThemeToggle />
        </div>

        <motion.form
          onSubmit={submit}
          className="surface w-full max-w-md p-7"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-5">
            <div className="chip"><UserPlus className="size-3.5" /> Create account</div>
            <h1 className="heading mt-2 text-2xl font-semibold">Let’s get you set up</h1>
            <p className="text-sm text-ink-500 dark:text-ink-400">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-500 hover:underline">
                Sign in
              </Link>
            </p>
          </div>
          <div className="space-y-3">
            <Input
              label="Full name"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <Input
              label="Email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            />
            <Input
              label="Password"
              type="password"
              required
              autoComplete="new-password"
              minLength={6}
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            />
          </div>
          <Button type="submit" className="mt-5 w-full !py-3" disabled={loading}>
            {loading ? 'Creating…' : 'Create account'}
          </Button>
          <div className="mt-4 text-center text-xs text-ink-500 dark:text-ink-400">
            <Link to="/about" className="hover:text-brand-500">About</Link>
            <span className="mx-2">•</span>
            <Link to="/contact" className="hover:text-brand-500">Contact</Link>
          </div>
        </motion.form>
      </div>
    </PageTransition>
  );
}
