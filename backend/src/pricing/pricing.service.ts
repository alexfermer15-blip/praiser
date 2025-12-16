import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { ExchangeRateService } from './exchange-rate.service';

export interface PricingInput {
  supplier_id: number;
  price_byn: number;
}

export interface PricingResult {
  margin_type: 'percent' | 'fixed';
  margin_value: number;
  final_price_byn: number;
}

@Injectable()
export class PricingService {
  private readonly logger = new Logger(PricingService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly exchangeRateService: ExchangeRateService,
  ) {}

  async applyPricing(input: PricingInput): Promise<PricingResult> {
    const { supplier_id, price_byn } = input;

    // Ищем подходящее правило
    const rule = await this.findApplicableRule(supplier_id, price_byn);
    
    if (!rule) {
      this.logger.warn(`No pricing rule found for supplier ${supplier_id}, price ${price_byn}`);
      return {
        margin_type: 'percent',
        margin_value: 0,
        final_price_byn: price_byn,
      };
    }

    let finalPriceByn: number;
    
    if (rule.marginType === 'percent') {
      finalPriceByn = price_byn * (1 + rule.marginValue.toNumber() / 100);
    } else {
      finalPriceByn = price_byn + rule.marginValue.toNumber();
    }

    this.logger.log(
      `Applied pricing rule: ${rule.name} (${rule.marginType} ${rule.marginValue}) to price ${price_byn}, result: ${finalPriceByn}`
    );

    return {
      margin_type: rule.marginType as 'percent' | 'fixed',
      margin_value: rule.marginValue.toNumber(),
      final_price_byn: Math.round(finalPriceByn * 100) / 100, // Округляем до 2 знаков
    };
  }

  private async findApplicableRule(
    supplier_id: number,
    price_byn: number,
  ) {
    // @ts-ignore
    return this.prisma.pricingRule.findFirst({
      where: {
        OR: [
          { supplierId: supplier_id },
          { supplierId: null },
        ],
        AND: [
          {
            OR: [
              { priceMinByn: null },
              { priceMinByn: { lte: price_byn } },
            ],
          },
          {
            OR: [
              { priceMaxByn: null },
              { priceMaxByn: { gte: price_byn } },
            ],
          },
        ],
      },
      orderBy: {
        priority: 'asc',
      },
    });
  }

  async createPricingRule(data: {
    name: string;
    supplier_id?: number;
    price_min_byn?: number;
    price_max_byn?: number;
    margin_type: 'percent' | 'fixed';
    margin_value: number;
    priority?: number;
  }) {
    // @ts-ignore
    return this.prisma.pricingRule.create({
      data: {
        name: data.name,
        supplierId: data.supplier_id,
        priceMinByn: data.price_min_byn,
        priceMaxByn: data.price_max_byn,
        marginType: data.margin_type,
        marginValue: data.margin_value,
        priority: data.priority || 100,
      },
    });
  }

  async updatePricingRule(id: number, data: Partial<{
    name: string;
    price_min_byn: number;
    price_max_byn: number;
    margin_type: 'percent' | 'fixed';
    margin_value: number;
    priority: number;
  }>) {
    // @ts-ignore
    return this.prisma.pricingRule.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.price_min_byn !== undefined && { priceMinByn: data.price_min_byn }),
        ...(data.price_max_byn !== undefined && { priceMaxByn: data.price_max_byn }),
        ...(data.margin_type && { marginType: data.margin_type }),
        ...(data.margin_value !== undefined && { marginValue: data.margin_value }),
        ...(data.priority !== undefined && { priority: data.priority }),
      },
    });
  }

  async getPricingRules(supplier_id?: number) {
    // @ts-ignore
    return this.prisma.pricingRule.findMany({
      where: supplier_id ? { supplierId: supplier_id } : {},
      orderBy: {
        priority: 'asc',
      },
    });
  }

  async deletePricingRule(id: number) {
    // @ts-ignore
    return this.prisma.pricingRule.delete({
      where: { id },
    });
  }
}