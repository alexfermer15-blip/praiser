import { Module } from '@nestjs/common';
import { PricingController } from './pricing.controller';
import { PricingService } from './pricing.service';
import { ExchangeRateService } from './exchange-rate.service';

@Module({
  controllers: [PricingController],
  providers: [PricingService, ExchangeRateService],
  exports: [PricingService, ExchangeRateService],
})
export class PricingModule {}