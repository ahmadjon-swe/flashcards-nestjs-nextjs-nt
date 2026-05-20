import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);

  // Cookie parsing middleware — must be before any route handlers
  app.use(cookieParser());

  // CORS — allow frontend origin with credentials (required for cookies)
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Prefix all routes with /api
  app.setGlobalPrefix('api');

  const port = process.env.PORT ?? 3001;
  await app.listen(port);

  logger.log(`🚀 Backend running → http://localhost:${port}/api`);
  logger.log(`   Environment: ${process.env.NODE_ENV ?? 'development'}`);
  console.log(`🚀 Backend running → http://localhost:${port}/api`);
  console.log(`   Environment: ${process.env.NODE_ENV ?? 'development'}`);
}

bootstrap();
