import {
  Injectable,
  HttpException,
  HttpStatus,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'crypto';
import { User } from '../users/entities/user.entity';
import { RefreshToken } from './entities/refresh-token.entity';

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MINUTES = 15;
const ACCESS_TOKEN_EXPIRES_IN = 3600; // 1 hour in seconds
const REFRESH_TOKEN_EXPIRES_DAYS = 7;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findOne({ where: { username } });

    if (!user) {
      return null;
    }

    if (user.status === 'DISABLED') {
      throw new HttpException('账户已被禁用', HttpStatus.UNAUTHORIZED);
    }

    if (user.lockedUntil && user.lockedUntil > new Date()) {
      throw new HttpException(
        '账户已锁定，请15分钟后重试',
        HttpStatus.LOCKED,
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      await this.handleFailedLogin(user);
      return null;
    }

    // Successful login: reset failed attempts and clear lock
    await this.userRepository.update(user.id, {
      failedLoginAttempts: 0,
      lockedUntil: null,
    });

    return user;
  }

  private async handleFailedLogin(user: User): Promise<void> {
    const newAttempts = user.failedLoginAttempts + 1;

    if (newAttempts >= MAX_FAILED_ATTEMPTS) {
      const lockedUntil = new Date();
      lockedUntil.setMinutes(lockedUntil.getMinutes() + LOCK_DURATION_MINUTES);
      await this.userRepository.update(user.id, {
        failedLoginAttempts: newAttempts,
        lockedUntil,
      });
    } else {
      await this.userRepository.update(user.id, {
        failedLoginAttempts: newAttempts,
      });
    }
  }

  async login(user: User): Promise<{
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    role: string;
  }> {
    const payload = { sub: user.id, role: user.role };
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });

    const refreshTokenValue = randomUUID();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_TOKEN_EXPIRES_DAYS);

    const refreshToken = this.refreshTokenRepository.create({
      userId: user.id,
      token: refreshTokenValue,
      expiresAt,
      revoked: false,
    });
    await this.refreshTokenRepository.save(refreshToken);

    return {
      accessToken,
      refreshToken: refreshTokenValue,
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
      role: user.role,
    };
  }

  async refreshToken(token: string): Promise<{ accessToken: string }> {
    const refreshToken = await this.refreshTokenRepository.findOne({
      where: { token },
      relations: ['user'],
    });

    if (!refreshToken) {
      throw new UnauthorizedException('无效的刷新令牌');
    }

    if (refreshToken.revoked) {
      throw new UnauthorizedException('刷新令牌已撤销');
    }

    if (refreshToken.expiresAt < new Date()) {
      throw new UnauthorizedException('刷新令牌已过期');
    }

    const user = refreshToken.user;

    if (user.status === 'DISABLED') {
      throw new UnauthorizedException('账户已被禁用');
    }

    const payload = { sub: user.id, role: user.role };
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: ACCESS_TOKEN_EXPIRES_IN,
    });

    return { accessToken };
  }

  async logout(userId: number, token: string): Promise<void> {
    await this.refreshTokenRepository.update(
      { userId, token },
      { revoked: true },
    );
  }
}
