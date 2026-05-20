'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { cardsService, Flashcard, CardStatus } from '@/services/cards.service';
import { Button } from '@/components/ui/Button';

type PageState = 'loading' | 'ready' | 'empty' | 'error';

interface Session {
  known: number;
  unknown: number;
}

export default function StudyPage() {
  const [pageState, setPageState] = useState<PageState>('loading');
  const [card, setCard] = useState<Flashcard | null>(null);
  const [total, setTotal] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [marking, setMarking] = useState(false);
  const [session, setSession] = useState<Session>({ known: 0, unknown: 0 });

  const loadCard = useCallback(async () => {
    setPageState('loading');
    setFlipped(false);
    try {
      const { card: c, total: t } = await cardsService.getRandom();
      setCard(c);
      setTotal(t);
      setPageState('ready');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      setPageState(msg.toLowerCase().includes('no flashcards') ? 'empty' : 'error');
    }
  }, []);

  useEffect(() => {
    loadCard();
  }, [loadCard]);

  const mark = async (status: CardStatus) => {
    if (!card || marking) return;
    setMarking(true);
    try {
      await cardsService.updateStatus(card.id, status);
      setSession((s) => ({
        known: status === 'known' ? s.known + 1 : s.known,
        unknown: status === 'unknown' ? s.unknown + 1 : s.unknown,
      }));
      await loadCard();
    } finally {
      setMarking(false);
    }
  };

  const sessionTotal = session.known + session.unknown;
  const sessionPct =
    sessionTotal > 0 ? Math.round((session.known / sessionTotal) * 100) : 0;

  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl text-ink mb-1">Study mode</h1>
          {total > 0 && (
            <p className="text-sm font-mono text-ink-muted">{total} cards in deck</p>
          )}
        </div>

        {sessionTotal > 0 && (
          <div className="border-2 border-ink bg-paper-cream px-4 py-3 text-right">
            <p className="text-xs font-mono text-ink-muted">Session</p>
            <p className="font-display text-2xl text-ink">{sessionPct}%</p>
            <p className="text-xs font-mono text-ink-muted">
              {session.known}✓ · {session.unknown}✗
            </p>
          </div>
        )}
      </div>

      {/* ── Loading ──────────────────────────────────── */}
      {pageState === 'loading' && (
        <div className="flex justify-center items-center h-64">
          <div className="w-8 h-8 border-2 border-ink border-t-accent rounded-full animate-spin" />
        </div>
      )}

      {/* ── Empty ────────────────────────────────────── */}
      {pageState === 'empty' && (
        <div className="border-2 border-dashed border-ink/25 p-16 text-center">
          <p className="font-display text-3xl text-ink mb-3">No cards yet</p>
          <p className="text-sm text-ink-muted mb-8">
            Create some flashcards before studying
          </p>
          <Link href="/cards">
            <Button>Create cards →</Button>
          </Link>
        </div>
      )}

      {/* ── Error ────────────────────────────────────── */}
      {pageState === 'error' && (
        <div className="border-2 border-accent p-10 text-center">
          <p className="font-display text-2xl text-ink mb-4">Something went wrong</p>
          <Button variant="secondary" onClick={loadCard}>
            Try again
          </Button>
        </div>
      )}

      {/* ── Card ─────────────────────────────────────── */}
      {pageState === 'ready' && card && (
        <div className="flex flex-col items-center gap-6">
          {/* Flip card */}
          <div className="card-scene w-full" style={{ height: '300px' }}>
            <div className={`card-flipper ${flipped ? 'is-flipped' : ''}`}>
              {/* Front — question */}
              <div
                className="card-face border-2 border-ink bg-paper-cream shadow-brutal cursor-pointer
                           flex flex-col items-center justify-center p-10 select-none"
                onClick={() => !flipped && setFlipped(true)}
              >
                <p className="text-xs font-mono text-ink-muted/60 uppercase tracking-widest mb-6">
                  Question
                </p>
                <p className="font-display text-2xl text-ink text-center leading-relaxed">
                  {card.question}
                </p>
                {!flipped && (
                  <p className="absolute bottom-5 text-xs font-mono text-ink-muted/50">
                    tap to reveal
                  </p>
                )}
                <span
                  className={`absolute top-4 right-4 text-xs font-mono px-2 py-0.5 border ${
                    card.status === 'known'
                      ? 'border-sage text-sage'
                      : 'border-ink-muted/40 text-ink-muted'
                  }`}
                >
                  {card.status}
                </span>
              </div>

              {/* Back — answer */}
              <div
                className="card-face card-face--back border-2 border-ink bg-ink
                           flex flex-col items-center justify-center p-10 select-none"
              >
                <p className="text-xs font-mono text-paper/40 uppercase tracking-widest mb-6">
                  Answer
                </p>
                <p className="font-display text-2xl text-paper text-center leading-relaxed">
                  {card.answer}
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          {!flipped ? (
            <Button size="lg" variant="secondary" onClick={() => setFlipped(true)}>
              Reveal answer
            </Button>
          ) : (
            <div className="flex gap-4 w-full max-w-sm">
              <Button
                variant="secondary"
                size="lg"
                className="flex-1"
                isLoading={marking}
                onClick={() => mark('unknown')}
              >
                ✗ Still learning
              </Button>
              <Button
                variant="success"
                size="lg"
                className="flex-1"
                isLoading={marking}
                onClick={() => mark('known')}
              >
                ✓ Got it
              </Button>
            </div>
          )}

          <button
            className="text-sm font-mono text-ink-muted hover:text-ink underline underline-offset-2 transition-colors"
            onClick={loadCard}
            disabled={marking}
          >
            Skip →
          </button>

          {/* Session progress */}
          {sessionTotal > 0 && (
            <div className="w-full border-t-2 border-ink/10 pt-5 mt-2">
              <div className="flex justify-between text-xs font-mono text-ink-muted mb-1.5">
                <span>{sessionTotal} reviewed this session</span>
                <span>{sessionPct}% known</span>
              </div>
              <div className="h-2 bg-paper border border-ink/20 overflow-hidden">
                <div
                  className="h-full bg-sage transition-all duration-500 ease-out"
                  style={{ width: `${sessionPct}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
