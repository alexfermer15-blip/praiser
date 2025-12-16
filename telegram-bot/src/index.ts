import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  const configService = app.get(ConfigService);
  const botToken = configService.get<string>('BOT_TOKEN');
  
  if (!botToken) {
    console.error('BOT_TOKEN is required');
    process.exit(1);
  }

  console.log('🤖 PRAISER Telegram Bot is starting...');
  
  await app.listen(process.env.PORT || 3002);
  console.log(`🚀 Bot is running on port ${process.env.PORT || 3002}`);
}

bootstrap();