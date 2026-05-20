import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CardsController } from './cards.controller';
import { CardsService } from './cards.service';
import { Flashcard } from '../entities/flashcard.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Flashcard]), AuthModule],
  controllers: [CardsController],
  providers: [CardsService],
})
export class CardsModule {}
