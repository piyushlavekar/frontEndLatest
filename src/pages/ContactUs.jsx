import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Github, Mail, MapPin, MessageCircle, Send, Twitter } from 'lucide-react';

import PageTransition from '../components/common/PageTransition.jsx';
import Card from '../components/common/Card.jsx';
import Input from '../components/common/Input.jsx';
import Button from '../components/common/Button.jsx';
import PublicTopbar from '../components/layout/PublicTopbar.jsx';
import PublicFooter from '../components/layout/PublicFooter.jsx';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@algo.app', href: 'mailto:hello@algo.app' },
  { icon: MapPin, label: 'Office', value: 'Pune, Maharashtra, India' },
  { icon: Twitter, label: 'Twitter', value: '@algo_app', href: 'https://twitter.com' },
  { icon: Github, label: 'GitHub', value: 'github.com/algo', href: 'https://github.com' },
];

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Name, email and message are required');
      return;
    }
    setLoading(true);
    // Stubbed — swap in a real endpoint (e.g. /api/contact) when ready.
    await new Promise((r) => setTimeout(r, 600));
    toast.success('Thanks — we’ll be in touch soon.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <PageTransition className="min-h-screen">
      <PublicTopbar />

      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="chip"><MessageCircle className="size-3.5" /> Contact us</div>
          <h1 className="heading mt-3 text-4xl font-bold leading-tight sm:text-5xl">
            We read every message. Promise.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-500 dark:text-ink-300">
            Found a bug, have a feature idea, or want to say hi? Drop us a note below or reach
            out on any of the channels on the right.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-20 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <form onSubmit={submit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Your name"
                placeholder="Ada Lovelace"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                required
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                required
              />
            </div>
            <Input
              label="Subject"
              placeholder="Feature idea / bug / partnership…"
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            />
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-ink-600 dark:text-ink-300">
                Message
              </span>
              <textarea
                rows={6}
                className="input !py-3"
                placeholder="Tell us more…"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                required
              />
            </label>
            <div className="flex justify-end">
              <Button type="submit" disabled={loading} className="!px-5 !py-3">
                <Send className="size-4" /> {loading ? 'Sending…' : 'Send message'}
              </Button>
            </div>
          </form>
        </Card>

        <div className="space-y-4 lg:col-span-2">
          <Card>
            <div className="heading text-lg font-semibold">Reach out</div>
            <div className="mt-3 space-y-3">
              {contactInfo.map((c) => (
                <a
                  key={c.label}
                  href={c.href || '#'}
                  target={c.href?.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  className="surface-glass flex items-center gap-3 p-3 transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                    <c.icon className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-ink-500 dark:text-ink-400">{c.label}</div>
                    <div className="truncate text-sm font-medium">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </Card>

          <Card>
            <div className="heading text-lg font-semibold">Response time</div>
            <p className="mt-2 text-sm text-ink-500 dark:text-ink-400">
              We reply to most messages within 24 hours on weekdays. For bug reports, please
              include your browser and what you were doing when it happened.
            </p>
          </Card>
        </div>
      </section>

      <PublicFooter />
    </PageTransition>
  );
}
