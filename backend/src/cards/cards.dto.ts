import {
  IsString,
  MinLength,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { CardStatus } from '../entities/flashcard.entity';

export class CreateCardDto {
  @IsString()
  @MinLength(1, { message: 'Question cannot be empty' })
  @MaxLength(1000, { message: 'Question must not exceed 1000 characters' })
  question: string;

  @IsString()
  @MinLength(1, { message: 'Answer cannot be empty' })
  @MaxLength(2000, { message: 'Answer must not exceed 2000 characters' })
  answer: string;
}

export class UpdateCardStatusDto {
  @IsEnum(CardStatus, {
    message: `Status must be one of: ${Object.values(CardStatus).join(', ')}`,
  })
  status: CardStatus;
}
