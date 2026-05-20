import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flashcard, CardStatus } from '../entities/flashcard.entity';
import { CreateCardDto, UpdateCardStatusDto } from './cards.dto';

export interface CardStats {
  total: number;
  known: number;
  unknown: number;
}

@Injectable()
export class CardsService {
  private readonly logger = new Logger(CardsService.name);

  constructor(
    @InjectRepository(Flashcard)
    private readonly cardRepo: Repository<Flashcard>,
  ) {}

  async create(userId: string, dto: CreateCardDto): Promise<Flashcard> {
    const card = this.cardRepo.create({
      question: dto.question,
      answer: dto.answer,
      userId,
    });
    const saved = await this.cardRepo.save(card);
    this.logger.log(`Card created [${saved.id}] by user [${userId}]`);
    return saved;
  }

  async findAll(userId: string): Promise<{ cards: Flashcard[]; stats: CardStats }> {
    const cards = await this.cardRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });

    const known = cards.filter((c) => c.status === CardStatus.KNOWN).length;

    return {
      cards,
      stats: {
        total: cards.length,
        known,
        unknown: cards.length - known,
      },
    };
  }

  async findRandom(userId: string): Promise<{ card: Flashcard; total: number }> {
    const total = await this.cardRepo.count({ where: { userId } });

    if (total === 0) {
      throw new NotFoundException(
        'You have no flashcards yet. Create some first!',
      );
    }

    // PostgreSQL random row — efficient for our use case
    const card = await this.cardRepo
      .createQueryBuilder('card')
      .where('card.user_id = :userId', { userId })
      .orderBy('RANDOM()')
      .limit(1)
      .getOne();

    if (!card) {
      throw new NotFoundException('Could not retrieve a random card');
    }

    return { card, total };
  }

  async updateStatus(
    userId: string,
    cardId: string,
    dto: UpdateCardStatusDto,
  ): Promise<Flashcard> {
    const card = await this.findOwnedCard(userId, cardId);
    card.status = dto.status;
    return this.cardRepo.save(card);
  }

  async delete(userId: string, cardId: string): Promise<{ message: string }> {
    const card = await this.findOwnedCard(userId, cardId);
    await this.cardRepo.remove(card);
    this.logger.log(`Card deleted [${cardId}] by user [${userId}]`);
    return { message: 'Card deleted successfully' };
  }

  // ─── Private helpers ──────────────────────────────────────────────────────

  private async findOwnedCard(userId: string, cardId: string): Promise<Flashcard> {
    const card = await this.cardRepo.findOne({ where: { id: cardId } });

    if (!card) {
      throw new NotFoundException(`Card not found`);
    }
    if (card.userId !== userId) {
      throw new ForbiddenException(`You do not have access to this card`);
    }

    return card;
  }
}
