import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateToken(token: string): Promise<any> {
    try {
      const payload = this.jwtService.verify(token);
      return payload;
    } catch (error) {
      return null;
    }
  }

  async validateApiToken(apiToken: string): Promise<any> {
    try {
      // Ищем пользователя с таким API токеном
      // @ts-ignore
      const botUser = await this.prisma.botUser.findFirst({
        where: { apiToken },
      });

      if (!botUser) {
        return null;
      }

      // Создаем JWT токен для сессии
      const payload = {
        sub: botUser.id,
        telegramUserId: botUser.telegramUserId,
        type: 'bot',
      };

      return {
        ...payload,
        accessToken: this.jwtService.sign(payload),
      };
    } catch (error) {
      return null;
    }
  }

  async generateApiToken(telegramUserId: number): Promise<string> {
    const apiToken = this.generateRandomToken();
    
    // Сохраняем или обновляем пользователя
    // @ts-ignore
    await this.prisma.botUser.upsert({
      where: { telegramUserId },
      update: { apiToken },
      create: {
        telegramUserId,
        apiToken,
      },
    });

    return apiToken;
  }

  private generateRandomToken(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 32; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}