import { apiClient } from '@/lib/api-client';

export type CardStatus = 'known' | 'unknown';

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  status: CardStatus;
  userId: string;
  createdAt: string;
}

export interface CardStats {
  total: number;
  known: number;
  unknown: number;
}

export interface CardsResponse {
  cards: Flashcard[];
  stats: CardStats;
}

export interface RandomCardResponse {
  card: Flashcard;
  total: number;
}

export const cardsService = {
  getAll: () =>
    apiClient.get<CardsResponse>('/cards'),

  getRandom: () =>
    apiClient.get<RandomCardResponse>('/cards/random'),

  create: (question: string, answer: string) =>
    apiClient.post<Flashcard>('/cards', { question, answer }),

  updateStatus: (id: string, status: CardStatus) =>
    apiClient.patch<Flashcard>(`/cards/${id}/status`, { status }),

  delete: (id: string) =>
    apiClient.delete<{ message: string }>(`/cards/${id}`),
};
