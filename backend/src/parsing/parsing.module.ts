import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { ParsingController } from './parsing.controller';
import { ParsingService } from './parsing.service';
import { TextPriceParser } from './parsers/text-price.parser';
import { TabularPriceParser } from './parsers/tabular-price.parser';
import { NormalizationService } from './normalization.service';
import { ExchangeRateService } from '../pricing/exchange-rate.service';
import { PricingService } from '../pricing/pricing.service';

@Module({
  imports: [
    MulterModule.register({
      dest: './uploads',
      limits: {
        fileSize: 10 * 1024 * 1024, // 10MB
      },
    }),
  ],
  controllers: [ParsingController],
  providers: [
    ParsingService,
    TextPriceParser,
    TabularPriceParser,
    NormalizationService,
    ExchangeRateService,
    PricingService,
  ],
  exports: [ParsingService, TextPriceParser, TabularPriceParser, NormalizationService],
})
export class ParsingModule {}