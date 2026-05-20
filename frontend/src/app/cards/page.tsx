'use client';

import { useEffect, useState, FormEvent } from 'react';
import { cardsService, Flashcard } from '@/services/cards.service';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/lib/api-client';

// ── Card row ─────────────────────────────────────────────────────────────────
function CardRow({
  card,
  onDelete,
}: {
  card: Flashcard;
  onDelete: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Delete this card permanently?')) return;
    setDeleting(true);
    try {
      await cardsService.delete(card.id);
      onDelete(card.id);
    } catch {
      setDeleting(false);
    }
  };

  return (
    <div className="border-2 border-ink bg-paper-cream animate-slide-up">
      {/* Header row — always visible */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-paper-warm transition-colors"
      >
        <span
          className={`shrink-0 text-xs font-mono px-2 py-0.5 border ${
            card.status === 'known'
              ? 'border-sage text-sage bg-sage/10'
              : 'border-ink-muted/40 text-ink-muted'
          }`}
        >
          {card.status}
        </span>
        <span className="flex-1 text-sm font-medium text-ink line-clamp-1">
          {card.question}
        </span>
        <span className="text-ink-muted text-xs font-mono">{open ? '▲' : '▼'}</span>
      </button>

      {/* Expanded body */}
      {open && (
        <div className="border-t-2 border-ink px-5 py-4 bg-amber-50/30">
          <p className="text-xs font-mono uppercase tracking-wider text-ink-muted mb-2">Answer</p>
          <p className="text-sm text-ink leading-relaxed mb-4">{card.answer}</p>
          <div className="flex justify-between items-center">
            <span className="text-xs font-mono text-ink-muted">
              {new Date(card.createdAt).toLocaleDateString()}
            </span>
            <Button
              variant="danger"
              size="sm"
              isLoading={deleting}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function CardsPage() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    cardsService.getAll()
      .then((d) => setCards(d.cards))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');
    const q = question.trim();
    const a = answer.trim();
    if (!q || !a) {
      setFormError('Both fields are required.');
      return;
    }
    setCreating(true);
    try {
      const card = await cardsService.create(q, a);
      setCards((prev) => [card, ...prev]);
      setQuestion('');
      setAnswer('');
    } catch (err) {
      setFormError(err instanceof ApiError ? err.message : 'Failed to create card.');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = (id: string) =>
    setCards((prev) => prev.filter((c) => c.id !== id));

  const filtered = search
    ? cards.filter(
        (c) =>
          c.question.toLowerCase().includes(search.toLowerCase()) ||
          c.answer.toLowerCase().includes(search.toLowerCase()),
      )
    : cards;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl text-ink mb-1">My Cards</h1>
        <p className="text-sm text-ink-muted font-mono">
          {cards.length} card{cards.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* ── Create form ──────────────────────────── */}
        <div className="lg:col-span-2">
          <div className="border-2 border-ink bg-paper-cream shadow-brutal p-6 sticky top-20">
            <h2 className="font-display text-xl text-ink mb-5">New Card</h2>

            {formError && (
              <div className="mb-4 px-3 py-2 border-2 border-accent text-accent text-xs bg-red-50">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              <Textarea
                label="Question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="What is React?"
                rows={3}
                required
              />
              <Textarea
                label="Answer"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="A JavaScript library for building UIs."
                rows={4}
                required
              />
              <Button type="submit" isLoading={creating} className="w-full">
                Add card
              </Button>
            </form>
          </div>
        </div>

        {/* ── Cards list ───────────────────────────── */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <Input
            placeholder="Search cards…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading && (
            <>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-14 border-2 border-ink animate-pulse bg-paper-warm" />
              ))}
            </>
          )}

          {!loading && filtered.length === 0 && (
            <div className="border-2 border-dashed border-ink/25 p-10 text-center">
              <p className="font-display text-xl text-ink mb-1">
                {search ? 'No results' : 'No cards yet'}
              </p>
              <p className="text-sm text-ink-muted">
                {search ? 'Try a different term' : 'Use the form to create your first card'}
              </p>
            </div>
          )}

          {!loading &&
            filtered.map((card) => (
              <CardRow key={card.id} card={card} onDelete={handleDelete} />
            ))}
        </div>
      </div>
    </div>
  );
}
