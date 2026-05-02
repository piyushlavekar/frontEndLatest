import { useState } from 'react';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { Moon, Sun, User } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useTheme } from '../hooks/useTheme.js';
import { updateProfile } from '../store/slices/authSlice.js';

export default function ProfilePage() {
  const { user } = useAuth();
  const { mode, set } = useTheme();
  const dispatch = useDispatch();

  const [name, setName] = useState(user?.name || '');
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await dispatch(updateProfile({ name, theme: mode })).unwrap();
      toast.success('Profile updated');
    } catch (err) {
      toast.error(err || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div>
        <div className="chip"><User className="size-3.5" /> Account</div>
        <h1 className="heading mt-2 text-2xl font-semibold sm:text-3xl">Profile</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400">
          Personal settings and theme preference.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <form onSubmit={save} className="space-y-3">
            <div className="heading text-lg font-semibold">Identity</div>
            <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
            <Input label="Email" value={user?.email || ''} disabled />
            <div className="pt-2">
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving…' : 'Save changes'}
              </Button>
            </div>
          </form>
        </Card>

        <Card>
          <div className="heading text-lg font-semibold">Appearance</div>
          <p className="text-sm text-ink-500 dark:text-ink-400">
            Choose how the app looks. This is stored on your account.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { key: 'light', label: 'Light', Icon: Sun },
              { key: 'dark', label: 'Dark', Icon: Moon },
            ].map(({ key, label, Icon }) => (
              <button
                key={key}
                onClick={() => set(key)}
                className={`surface-glass flex items-center gap-3 rounded-xl p-4 text-left transition ${mode === key ? 'ring-2 ring-brand-400/60' : ''}`}
              >
                <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
                  <Icon className="size-4" />
                </div>
                <div>
                  <div className="heading font-semibold">{label}</div>
                  <div className="text-xs text-ink-500 dark:text-ink-400">{key === mode ? 'Active' : 'Tap to switch'}</div>
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
