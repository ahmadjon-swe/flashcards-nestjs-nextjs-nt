import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  Logger,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { User } from '../entities/user.entity';
import { RegisterDto, LoginDto } from './auth.dto';
import { JwtPayload } from '../common/guards/jwt-auth.guard';

const BCRYPT_ROUNDS = 12;

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto): Promise<string> {
    const existing = await this.userRepo.findOne({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('An account with this email already exists');
    }

    const hashed = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    try {
      const user = this.userRepo.create({ email: dto.email, password: hashed });
      await this.userRepo.save(user);
      this.logger.log(`Registered new user: ${user.email}`);
      return this.signToken(user);
    } catch {
      throw new InternalServerErrorException('Failed to create account');
    }
  }

  async login(dto: LoginDto): Promise<string> {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });

    // Constant-time comparison to prevent user enumeration
    const passwordToCheck = user?.password ?? '$2b$12$invalidhashfortimingattack00000';
    const valid = await bcrypt.compare(dto.password, passwordToCheck);

    if (!user || !valid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    this.logger.log(`User logged in: ${user.email}`);
    return this.signToken(user);
  }

  async getMe(userId: string): Promise<Omit<User, 'password' | 'cards'> & { totalCards: number }> {
    const user = await this.userRepo.findOne({
      where: { id: userId },
      relations: { cards: false },
      select: { id: true, email: true, createdAt: true },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const totalCards = await this.userRepo
      .createQueryBuilder('user')
      .leftJoin('user.cards', 'card')
      .where('user.id = :id', { id: userId })
      .select('COUNT(card.id)', 'count')
      .getRawOne<{ count: string }>();

    return {
      ...user,
      totalCards: parseInt(totalCards?.count ?? '0', 10),
    };
  }

  private signToken(user: User): string {
    const payload: Omit<JwtPayload, 'iat' | 'exp'> = {
      sub: user.id,
      email: user.email,
    };
    return this.jwtService.sign(payload, {
      secret: this.config.getOrThrow<string>('JWT_SECRET'),
      expiresIn: this.config.get<string>('JWT_EXPIRES_IN', '7d'),
    });
  }
}
