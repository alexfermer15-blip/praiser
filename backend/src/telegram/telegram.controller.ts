import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TelegramService } from './telegram.service';
import { WebhookDto } from './dto/webhook.dto';

@ApiTags('telegram')
@Controller('telegram')
export class TelegramController {
  constructor(private readonly telegramService: TelegramService) {}

  @Post('webhook')
  @ApiOperation({ summary: 'Telegram webhook' })
  async webhook(@Body() webhookDto: WebhookDto) {
    return this.telegramService.handleWebhook(webhookDto);
  }

  @Get('info')
  @ApiOperation({ summary: 'Get bot info' })
  async getBotInfo() {
    return this.telegramService.getBotInfo();
  }
}