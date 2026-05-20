import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_FILTER, APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CardsModule } from './cards/cards.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { typeOrmConfig } from './database.config';

@Module({
  imports: [
    // Config must be loaded first — everything else depends on it
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: typeOrmConfig,
    }),
    AuthModule,
    CardsModule,
  ],
  providers: [
    // Global exception handler — catches everything
    {
      provide: APP_FILTER,
      useClass: GlobalExceptionFilter,
    },
    // Global validation pipe — applies to all routes
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,           // Strip unknown fields
        forbidNonWhitelisted: true, // Reject unknown fields
        transform: true,           // Auto-transform to DTO types
        transformOptions: { enableImplicitConversion: true },
      }),
    },
  ],
})
export class AppModule {}
