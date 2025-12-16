import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MatchingService } from './matching.service';
import { BearerAuthGuard } from '../auth/guards/bearer-auth.guard';
import { AutoMatchDto } from './dto/auto-match.dto';

@ApiTags('matching')
@Controller('matching')
@UseGuards(BearerAuthGuard)
@ApiBearerAuth()
export class MatchingController {
  constructor(private readonly matchingService: MatchingService) {}

  @Post('auto')
  @ApiOperation({ summary: 'Auto match products' })
  async autoMatch(@Body() autoMatchDto: AutoMatchDto) {
    return this.matchingService.autoMatch(autoMatchDto.siteId, autoMatchDto.supplierId);
  }

  @Get('links/:siteId')
  @ApiOperation({ summary: 'Get product links for site' })
  async getLinks(@Param('siteId') siteId: number) {
    return this.matchingService.getLinks(siteId);
  }
}