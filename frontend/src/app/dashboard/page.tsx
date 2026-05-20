'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import { cardsService, CardsResponse } from '@/services/cards.service';
import { Button } from '@/components/ui/Button';

function StatBox({
  label,
  value,
  dark = false,
}: {
  label: string;
  value: string | number;
  dark?: boolean;
}) {
  return (
    <div
      className={`border-2 border-ink p-5 flex flex-col gap-1 ${
        dark ? 'bg-ink text-paper' : 'bg-paper-cream'
      }`}
    >
      <span className={`text-xs font-mono uppercase tracking-wider ${dark ? 'text-paper/50' : 'text-ink-muted'}`}>
        {label}
      </span>
      <span className={`font-display text-4xl font-bold ${dark ? 'text-paper' : 'text-ink'}`}>
        {value}
      </span>
    </div>
  );
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const [data, setData] = useState<CardsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cardsService.getAll().then(setData).finally(() => setLoading(false));
  }, []);

  const mastery =
    data && data.stats.total > 0
      ? Math.round((data.stats.known / data.stats.total) * 100)
      : 0;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-sm font-mono text-ink-muted mb-0.5">{greeting()},</p>
          <h1 className="font-display text-4xl text-ink">
            {user?.email?.split('@')[0] ?? 'Learner'}
          </h1>
        </div>
        <div className="flex gap-3">
          <Link href="/cards">
            <Button variant="secondary" size="sm">Manage cards</Button>
          </Link>
          <Link href="/study">
            <Button size="sm">Study now →</Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 border-2 border-ink animate-pulse bg-paper-warm" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatBox label="Total cards" value={data?.stats.total ?? 0} dark />
          <StatBox label="Known" value={data?.stats.known ?? 0} />
          <StatBox label="To learn" value={data?.stats.unknown ?? 0} />
          <StatBox label="Mastery" value={`${mastery}%`} />
        </div>
      )}

      {/* Progress bar */}
      {!loading && (data?.stats.total ?? 0) > 0 && (
        <div className="border-2 border-ink bg-paper-cream p-5 mb-8">
          <div className="flex justify-between text-xs font-mono text-ink-muted mb-2">
            <span>Progress</span>
            <span>{data?.stats.known} / {data?.stats.total} known</span>
          </div>
          <div className="h-2.5 bg-paper border border-ink overflow-hidden">
            <div
              className="h-full bg-sage transition-all duration-700 ease-out"
              style={{ width: `${mastery}%` }}
            />
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/study"
          className="group border-2 border-ink bg-paper-cream p-6 shadow-brutal hover:shadow-brutal-lg hover:-translate-x-px hover:-translate-y-px transition-all block"
        >
          <div className="text-2xl mb-3">🎲</div>
          <h3 className="font-display text-xl text-ink mb-1">Study mode</h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Flip through cards randomly. Mark what you know.
          </p>
        </Link>

        <Link
          href="/cards"
          className="group border-2 border-ink bg-paper-cream p-6 shadow-brutal hover:shadow-brutal-lg hover:-translate-x-px hover:-translate-y-px transition-all block"
        >
          <div className="text-2xl mb-3">✏️</div>
          <h3 className="font-display text-xl text-ink mb-1">Manage cards</h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Create, browse, and delete your flashcards.
          </p>
        </Link>
      </div>

      {/* Empty state */}
      {!loading && data?.stats.total === 0 && (
        <div className="mt-8 border-2 border-dashed border-ink/25 p-12 text-center">
          <p className="font-display text-2xl text-ink mb-2">No cards yet</p>
          <p className="text-sm text-ink-muted mb-6">
            Create your first flashcard to start learning
          </p>
          <Link href="/cards">
            <Button>Create first card</Button>
          </Link>
        </div>
      )}
    </div>
  );
}
