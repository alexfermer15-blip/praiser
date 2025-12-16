import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { NormalizationService } from '../parsing/normalization.service';

export interface AutoMatchResult {
  linked: number;
  confidence: number;
}

@Injectable()
export class MatchingService {
  private readonly logger = new Logger(MatchingService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly normalizationService: NormalizationService,
  ) {}

  async autoMatch(siteId: number, supplierId: number): Promise<AutoMatchResult> {
    this.logger.log(`Starting auto matching for site ${siteId} and supplier ${supplierId}`);

    // @ts-ignore
    const siteProducts = await this.prisma.siteProduct.findMany({
      where: { siteId },
    });

    // @ts-ignore
    const products = await this.prisma.product.findMany({
      where: { supplierId },
    });

    let linked = 0;
    let totalConfidence = 0;

    for (const siteProduct of siteProducts) {
      // Сначала пробуем матчинг по SKU
      const skuMatch = products.find(product => 
        product.supplierSku && 
        product.supplierSku === siteProduct.sku
      );

      if (skuMatch) {
        await this.createLink(siteProduct.id, skuMatch.id, 'auto_sku', 1.0);
        linked++;
        totalConfidence += 1.0;
        continue;
      }

      // Затем матчинг по имени
      let bestMatch = null;
      let bestSimilarity = 0;

      for (const product of products) {
        const similarity = this.normalizationService.calculateSimilarity(
          siteProduct.nameNormalized,
          product.nameNormalized
        );

        if (similarity > bestSimilarity && similarity >= 0.8) {
          bestMatch = product;
          bestSimilarity = similarity;
        }
      }

      if (bestMatch) {
        await this.createLink(
          siteProduct.id, 
          bestMatch.id, 
          'auto_name', 
          bestSimilarity
        );
        linked++;
        totalConfidence += bestSimilarity;
      }
    }

    const avgConfidence = linked > 0 ? totalConfidence / linked : 0;

    this.logger.log(`Auto matching completed: ${linked} products linked, avg confidence: ${avgConfidence}`);

    return {
      linked,
      confidence: avgConfidence,
    };
  }

  async getLinks(siteId: number) {
    // @ts-ignore
    return this.prisma.productLink.findMany({
      where: {
        siteProduct: {
          siteId,
        },
      },
      include: {
        siteProduct: true,
        product: {
          include: {
            supplier: true,
          },
        },
      },
    });
  }

  async updateLink(linkId: number, productId: number) {
    // @ts-ignore
    return this.prisma.productLink.update({
      where: { id: linkId },
      data: {
        productId,
        matchType: 'manual',
        confidence: 1.0,
      },
    });
  }

  async deleteLink(linkId: number) {
    // @ts-ignore
    return this.prisma.productLink.delete({
      where: { id: linkId },
    });
  }

  private async createLink(
    siteProductId: number,
    productId: number,
    matchType: 'auto_sku' | 'auto_name' | 'manual',
    confidence: number,
  ) {
    // @ts-ignore
    const siteProduct = await this.prisma.siteProduct.findUnique({
      where: { id: siteProductId }
    });
    
    if (!siteProduct) {
      throw new Error(`Site product with ID ${siteProductId} not found`);
    }

    // @ts-ignore
    return this.prisma.productLink.upsert({
      where: {
        siteProductId_productId: {
          siteProductId,
          productId,
        },
      },
      update: {
        matchType,
        confidence,
      },
      create: {
        siteProductId,
        productId,
        siteId: siteProduct.siteId,
        matchType,
        confidence,
      },
    });
  }
}