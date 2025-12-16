import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { PrismaModule } from './database/prisma.module';
import { AuthModule } from './auth/auth.module';
import { SuppliersModule } from './suppliers/suppliers.module';
import { SitesModule } from './sites/sites.module';
import { ProductsModule } from './products/products.module';
import { ParsingModule } from './parsing/parsing.module';
import { PricingModule } from './pricing/pricing.module';
import { MatchingModule } from './matching/matching.module';
import { ExportModule } from './export/export.module';
import { TelegramModule } from './telegram/telegram.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests per minute
      },
    ]),

    // Static files (uploads)
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '../../uploads'),
      serveRoot: '/uploads',
    }),

    // Database
    PrismaModule,

    // Business modules
    AuthModule,
    SuppliersModule,
    SitesModule,
    ProductsModule,
    ParsingModule,
    PricingModule,
    MatchingModule,
    ExportModule,
    TelegramModule,
  ],
})
export class AppModule {}