import { Injectable, Logger } from '@nestjs/common';
import { Telegraf } from 'telegraf';

@Injectable()
export class TelegramService {
  private readonly logger = new Logger(TelegramService.name);
  private bot: Telegraf;

  constructor() {
    const botToken = process.env.BOT_TOKEN;
    if (!botToken) {
      throw new Error('BOT_TOKEN is required');
    }

    this.bot = new Telegraf(botToken);
    this.setupCommands();
  }

  private setupCommands() {
    this.bot.start((ctx) => {
      ctx.reply('👋 Добро пожаловать в PRAISER!\n\n' +
        'Этот бот поможет вам:\n' +
        '• Загружать прайсы поставщиков\n' +
        '• Сопоставлять товары\n' +
        '• Экспортировать обновленные цены\n\n' +
        'Используйте /help для просмотра всех команд');
    });

    this.bot.help((ctx) => {
      const helpText = '📋 <b>Доступные команды:</b>\n\n' +
        '/start - Начать работу с ботом\n' +
        '/auth - Авторизоваться с помощью API токена\n' +
        '/supplier - Выбрать поставщика\n' +
        '/upload - Загрузить прайс\n' +
        '/export - Экспортировать цены\n' +
        '/help - Показать это сообщение';

      ctx.reply(helpText);
    });

    this.bot.command('auth', (ctx) => {
      ctx.reply('🔐 Для авторизации введите ваш API токен:\n\n' +
        'Формат: /auth <YOUR_API_TOKEN>\n\n' +
        'Получить токен можно в веб-интерфейсе PRAISER');
    });

    this.bot.command('supplier', async (ctx) => {
      // Здесь будет логика получения списка поставщиков
      const suppliers = [
        { id: 1, name: 'Apple Supplier' },
        { id: 2, name: 'Garmin Supplier' },
      ];

      const keyboard = suppliers.map(supplier => [{
        text: supplier.name,
        callback_data: `supplier_${supplier.id}`,
      }]);

      ctx.reply('🏭 Выберите поставщика:', {
        reply_markup: {
          inline_keyboard: keyboard,
        },
      });
    });

    this.bot.command('upload', (ctx) => {
      ctx.reply('📤 Пожалуйста, отправьте файл прайса\n\n' +
        'Поддерживаемые форматы:\n' +
        '• Текстовый (Apple формат)\n' +
        '• Excel (.xlsx)\n' +
        '• CSV (.csv)\n\n' +
        'Убедитесь, что вы выбрали поставщика командой /supplier');
    });

    this.bot.command('export', (ctx) => {
      const sites = [
        { id: 1, name: 'WooCommerce Store' },
        { id: 2, name: 'Bitrix Site' },
      ];

      const keyboard = sites.map(site => [{
        text: site.name,
        callback_data: `export_${site.id}`,
      }]);

      ctx.reply('📤 Выберите сайт для экспорта:', {
        reply_markup: {
          inline_keyboard: keyboard,
        },
      });
    });

    this.bot.on('callback_query', async (ctx) => {
      const callbackData = ctx.callbackQuery.data;
      
      if (callbackData.startsWith('supplier_')) {
        const supplierId = parseInt(callbackData.split('_')[1]);
        ctx.answerCallbackQuery(`Выбран поставщик ID: ${supplierId}`);
        // Здесь сохраняем выбор поставщика в сессию
      } else if (callbackData.startsWith('export_')) {
        const siteId = parseInt(callbackData.split('_')[1]);
        ctx.answerCallbackQuery(`Выбран сайт ID: ${siteId}`);
        // Здесь запускаем процесс экспорта
      }
    });

    // Обработка документов (файлов)
    this.bot.on('document', async (ctx) => {
      const document = ctx.message.document;
      if (!document) return;

      ctx.reply('📄 Получен файл: ' + document.file_name + '\n\n' +
        'Начинаю обработку...\n' +
        'Файл: ' + document.file_name + '\n' +
        'Размер: ' + (document.file_size / 1024 / 1024).toFixed(2) + ' MB');
      
      // Здесь будет логика загрузки и обработки файла
      // В реальном приложении нужно скачать файл и отправить в API бэкенда
    });

    this.bot.on('message', (ctx) => {
      // Обработка текстовых сообщений
      if (ctx.message.text && ctx.message.text.includes('/auth')) {
        const token = ctx.message.text.replace('/auth', '').trim();
        if (token.length > 0) {
          ctx.reply('🔐 Проверяю API токен...');
          // Здесь будет валидация токена
        }
      }
    });

    // Обработка ошибок
    this.bot.catch((err, ctx) => {
      this.logger.error('Telegram bot error:', err);
      ctx.reply('❌ Произошла ошибка. Попробуйте еще раз.');
    });
  }

  async startBot() {
    await this.bot.launch();
    this.logger.log('🤖 PRAISER Telegram Bot started successfully');
  }

  getBotInfo() {
    return {
      name: 'PRAISER Bot',
      version: '1.0.0',
      description: 'Сервис для обработки прайсов поставщиков',
      commands: [
        { command: 'start', description: 'Начать работу' },
        { command: 'auth', description: 'Авторизация' },
        { command: 'supplier', description: 'Выбрать поставщика' },
        { command: 'upload', description: 'Загрузить прайс' },
        { command: 'export', description: 'Экспортировать цены' },
        { command: 'help', description: 'Помощь' },
      ],
    };
  }
}