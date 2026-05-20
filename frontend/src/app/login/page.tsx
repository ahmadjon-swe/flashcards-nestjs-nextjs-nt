'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/lib/api-client';

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const { initialize } = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await authService.login(email, password);
      await initialize();
      const redirectTo = params.get('redirectTo') ?? '/dashboard';
      router.replace(redirectTo);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Login failed. Please try again.');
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
            — learn smarter
          </p>
          <h2 className="font-display text-4xl text-paper leading-tight mb-6">
            The fastest way to memorise anything.
          </h2>
          <div className="flex flex-col gap-3 mt-8">
            {['Create cards in seconds', 'Study with spaced repetition', 'Track your mastery'].map(
              (t) => (
                <div key={t} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                  <span className="text-paper/70 text-sm">{t}</span>
                </div>
              ),
            )}
          </div>
        </div>

        <p className="text-ink-muted text-xs font-mono">Flashcards — open source</p>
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

          <h1 className="font-display text-3xl text-ink mb-1">Welcome back</h1>
          <p className="text-sm text-ink-muted mb-8">Sign in to your account</p>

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
              placeholder="••••••••"
              required
            />
            <Button type="submit" size="lg" isLoading={loading} className="w-full mt-1">
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-muted">
            No account?{' '}
            <Link href="/register" className="text-ink font-medium underline underline-offset-2 hover:text-accent">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
