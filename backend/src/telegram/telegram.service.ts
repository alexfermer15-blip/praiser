import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);

  async handleWebhook(webhookDto: any) {
    this.logger.log('Received telegram webhook', webhookDto);
    // Здесь будет логика обработки вебхуков от телеграм бота
    return { status: 'received' };
  }

  async getBotInfo() {
    return {
      name: 'PRAISER Bot',
      version: '1.0.0',
      status: 'active',
    };
  }
}