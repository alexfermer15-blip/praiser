import { Controller, Get, Param, UseGuards, Res } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ExportService } from './export.service';
import { BearerAuthGuard } from '../auth/guards/bearer-auth.guard';
import { Response } from 'express';

@ApiTags('export')
@Controller('export')
@UseGuards(BearerAuthGuard)
@ApiBearerAuth()
export class ExportController {
  constructor(private readonly exportService: ExportService) {}

  @Get(':siteId/:profileType')
  @ApiOperation({ summary: 'Export prices for site' })
  async exportPrices(
    @Param('siteId') siteId: number,
    @Param('profileType') profileType: 'woo_prices_csv' | 'bitrix_prices_csv',
    @Res() res: Response,
  ) {
    const csvStream = await this.exportService.exportSitePrices(siteId, profileType);
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${profileType}_${siteId}.csv"`);
    
    csvStream.pipe(res);
  }
}