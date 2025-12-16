import { Module } from '@nestjs/common';
import { MatchingController } from './matching.controller';
import { MatchingService } from './matching.service';
import { NormalizationService } from '../parsing/normalization.service';

@Module({
  controllers: [MatchingController],
  providers: [MatchingService, NormalizationService],
  exports: [MatchingService],
})
export class MatchingModule {}