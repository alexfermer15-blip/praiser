import { Controller, Post, Get, Param, Body, UploadedFile, UseInterceptors, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiOperation, ApiConsumes, ApiBearerAuth } from '@nestjs/swagger';
import { ParsingService, ProcessPriceListOptions, ProcessPriceListResult } from './parsing.service';
import { BearerAuthGuard } from '../auth/guards/bearer-auth.guard';
import { UploadPriceListDto } from './dto/upload-price-list.dto';

@ApiTags('parsing')
@Controller('parsing')
// @UseGuards(BearerAuthGuard)
@ApiBearerAuth()
export class ParsingController {
  constructor(private readonly parsingService: ParsingService) {}

  @Post('upload/:supplierId')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload price list file' })
  async uploadPriceList(
    @Param('supplierId') supplierId: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadPriceListDto: UploadPriceListDto,
  ) {
    if (!file) {
      throw new Error('File is required');
    }

    // В реальном приложении здесь будет сохранение файла и создание записи в price_lists
    return {
      fileId: Date.now(), // Временный ID
      fileName: file.originalname,
      filePath: file.path,
      mode: uploadPriceListDto.mode,
      supplierId,
    };
  }

  @Post('process/:priceListId')
  @ApiOperation({ summary: 'Process uploaded price list' })
  async processPriceList(
    @Param('priceListId') priceListId: number,
  ): Promise<ProcessPriceListResult> {
    // В реальном приложении здесь будет получение данных о загруженном файле из БД по priceListId
    // Для демонстрации используем временные данные
    const options: ProcessPriceListOptions = {
      supplierId: 1, // Временно, для демонстрации
      filePath: 'uploads\\2f5cbecc6498124fdb58392ed1dd5a03', // Путь из загрузки
      mode: 'text', // Временно, для демонстрации
    };

    return this.parsingService.processPriceList(options);
  }

  @Post('validate')
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Validate price list file' })
  async validatePriceList(
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadPriceListDto: UploadPriceListDto,
  ) {
    if (!file) {
      throw new Error('File is required');
    }

    return this.parsingService.validatePriceList(
      file.path,
      uploadPriceListDto.mode,
    );
  }

  @Get('exchange-rate')
  @ApiOperation({ summary: 'Get current USD to BYN exchange rate' })
  async getExchangeRate() {
    // Здесь будет вызов ExchangeRateService
    return {
      rate: 3.3, // Временное значение
      lastUpdate: new Date().toISOString(),
    };
  }
}