import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { TextPriceParser, ProductInput } from './parsers/text-price.parser';
import { TabularPriceParser } from './parsers/tabular-price.parser';
import { ExchangeRateService } from '../pricing/exchange-rate.service';
import { PricingService } from '../pricing/pricing.service';
import { NormalizationService } from './normalization.service';

export interface ProcessPriceListOptions {
  supplierId: number;
  filePath: string;
  mode: 'tabular' | 'text';
}

export interface ProcessPriceListResult {
  processed: number;
  created: number;
  updated: number;
  errors: number;
}

@Injectable()
export class ParsingService {
  private readonly logger = new Logger(ParsingService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly textPriceParser: TextPriceParser,
    private readonly tabularPriceParser: TabularPriceParser,
    private readonly exchangeRateService: ExchangeRateService,
    private readonly pricingService: PricingService,
    private readonly normalisationService: NormalizationService,
  ) {}

  async processPriceList(options: ProcessPriceListOptions): Promise<ProcessPriceListResult> {
    const { supplierId, filePath, mode } = options;
    
    this.logger.log(`Starting price list processing for supplier ${supplierId}, mode: ${mode}`);

    try {
      // Получаем курс валют
      const rate = await this.exchangeRateService.getUsdToBynRate();
      
      // Парсим файл
      const products = mode === 'tabular' 
        ? await this.tabularPriceParser.parseTabularPrice(filePath, supplierId)
        : await this.textPriceParser.parseTextPrice(await this.readFile(filePath), supplierId);

      if (products.length === 0) {
        this.logger.warn('No products found in price list');
        return { processed: 0, created: 0, updated: 0, errors: 0 };
      }

      let created = 0;
      let updated = 0;
      let errors = 0;

      for (const productData of products) {
        try {
          // Конвертируем цену в BYN
          const priceByn = productData.price_usd * rate;
          
          // Применяем наценку
          const pricingResult = await this.pricingService.applyPricing({
            supplier_id: supplierId,
            price_byn: priceByn,
          });

          // Сохраняем или обновляем продукт
          // @ts-ignore
          const existingProduct = await this.prisma.product.findFirst({
            where: {
              supplierId,
              nameRaw: productData.name_raw,
            },
          });

          if (existingProduct) {
            // @ts-ignore
            await this.prisma.product.update({
              where: { id: existingProduct.id },
              data: {
                priceUsd: productData.price_usd,
                priceByn,
                marginType: pricingResult.margin_type,
                marginValue: pricingResult.margin_value,
                finalPriceByn: pricingResult.final_price_byn,
                memory: productData.memory,
                color: productData.color,
                simType: productData.sim_type,
                updatedAt: new Date(),
              },
            });
            updated++;
          } else {
            // @ts-ignore
            await this.prisma.product.create({
              data: {
                supplierId,
                supplierSku: null, // Будет заполнено позже если есть
                nameRaw: productData.name_raw,
                nameNormalized: productData.name_normalized,
                priceUsd: productData.price_usd,
                priceByn,
                marginType: pricingResult.margin_type,
                marginValue: pricingResult.margin_value,
                finalPriceByn: pricingResult.final_price_byn,
                memory: productData.memory,
                color: productData.color,
                simType: productData.sim_type,
                currencyOriginal: 'USD',
              },
            });
            created++;
          }
        } catch (error) {
          this.logger.error(`Error processing product: ${productData.name_raw}`, error);
          errors++;
        }
      }

      const result = {
        processed: products.length,
        created,
        updated,
        errors,
      };

      this.logger.log(`Price list processing completed: ${JSON.stringify(result)}`);
      return result;
    } catch (error) {
      this.logger.error('Error processing price list', error);
      throw error;
    }
  }

  async validatePriceList(filePath: string, mode: 'tabular' | 'text'): Promise<{
    isValid: boolean;
    errors: string[];
  }> {
    const errors: string[] = [];

    try {
      const products = mode === 'tabular' 
        ? await this.tabularPriceParser.parseTabularPrice(filePath, 0)
        : await this.textPriceParser.parseTextPrice(await this.readFile(filePath), 0);

      if (products.length === 0) {
        errors.push('No products found in file');
      }

      // Проверяем формат данных
      for (const product of products.slice(0, 5)) { // Проверяем первые 5 продуктов
        if (!product.name_raw || product.name_raw.trim().length === 0) {
          errors.push('Product name is required');
        }
        if (!product.price_usd || product.price_usd <= 0) {
          errors.push('Product price must be greater than 0');
        }
      }

      return {
        isValid: errors.length === 0,
        errors,
      };
    } catch (error) {
      errors.push(`File parsing error: ${error.message}`);
      return {
        isValid: false,
        errors,
      };
    }
  }

  private async readFile(filePath: string): Promise<string> {
    const fs = require('fs').promises;
    return await fs.readFile(filePath, 'utf-8');
  }
}