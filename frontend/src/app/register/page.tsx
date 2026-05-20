'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/lib/api-client';

export default function RegisterPage() {
  const router = useRouter();
  const { initialize } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setLoading(true);
    try {
      await authService.register(email, password);
      await initialize();
      router.replace('/dashboard');
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : 'Registration failed. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-ink flex-col justify-between p-12">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-accent flex items-center justify-center">
            <span className="text-paper font-bold text-sm">F</span>
          </div>
          <span className="font-display text-xl text-paper font-bold">Flashcards</span>
        </div>

        <div>
          <p className="text-paper/40 text-xs font-mono uppercase tracking-widest mb-4">
            — get started
          </p>
          <h2 className="font-display text-4xl text-paper leading-tight mb-6">
            Start your learning journey today.
          </h2>
          <div className="grid grid-cols-2 gap-3 mt-8">
            {[
              { icon: '⚡', label: 'Quick setup' },
              { icon: '🎲', label: 'Random study mode' },
              { icon: '📊', label: 'Progress tracking' },
              { icon: '🔒', label: 'Private by default' },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="border border-ink-light px-3 py-2.5 flex items-center gap-2"
              >
                <span>{icon}</span>
                <span className="text-paper/70 text-xs">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-ink-muted text-xs font-mono">Free forever. No credit card needed.</p>
      </div>

      {/* Right panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-6 h-6 bg-ink flex items-center justify-center">
              <span className="text-paper text-xs font-bold">F</span>
            </div>
            <span className="font-display text-lg text-ink font-bold">Flashcards</span>
          </div>

          <h1 className="font-display text-3xl text-ink mb-1">Create account</h1>
          <p className="text-sm text-ink-muted mb-8">Free forever. No credit card.</p>

          {error && (
            <div className="mb-5 px-4 py-3 border-2 border-accent bg-red-50 text-accent text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoFocus
              required
            />
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
              hint="Must contain at least one letter and one number"
              required
            />
            <Input
              label="Confirm password"
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button type="submit" size="lg" isLoading={loading} className="w-full mt-1">
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-muted">
            Already have an account?{' '}
            <Link
              href="/login"
              className="text-ink font-medium underline underline-offset-2 hover:text-accent"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
