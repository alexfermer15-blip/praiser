import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Readable } from 'stream';

@Injectable()
export class ExportService {
  private readonly logger = new Logger(ExportService.name);

  constructor(private readonly prisma: PrismaService) {}

  async exportSitePrices(
    siteId: number,
    profileType: 'woo_prices_csv' | 'bitrix_prices_csv',
  ): Promise<Readable> {
    this.logger.log(`Exporting prices for site ${siteId}, profile: ${profileType}`);

    // Получаем все связи товаров для сайта
    // @ts-ignore
    const productLinks = await this.prisma.productLink.findMany({
      where: {
        siteProduct: {
          siteId,
        },
      },
      include: {
        siteProduct: {
          include: {
            site: true,
          },
        },
        product: {
          include: {
            supplier: true,
          },
        },
      },
    });

    if (productLinks.length === 0) {
      this.logger.warn('No product links found for export');
      return this.createEmptyCSV();
    }

    // Генерируем CSV в зависимости от типа профиля
    if (profileType === 'woo_prices_csv') {
      return this.generateWooCSV(productLinks);
    } else if (profileType === 'bitrix_prices_csv') {
      return this.generateBitrixCsv(productLinks);
    } else {
      throw new Error(`Unknown export profile type: ${profileType}`);
    }
  }

  private generateWooCSV(productLinks: any[]): Readable {
    const headers = ['ID', 'Regular price', 'Stock'];
    const rows = productLinks.map(link => [
      link.siteProduct.externalId,
      link.product.finalPriceByn.toString(),
      link.product.stock?.toString() || '0',
    ]);

    return this.createCSVStream(headers, rows);
  }

  private generateBitrixCsv(productLinks: any[]): Readable {
    const headers = ['ID', 'PRICE', 'QUANTITY'];
    const rows = productLinks.map(link => [
      link.siteProduct.externalId,
      link.product.finalPriceByn.toString(),
      link.product.stock?.toString() || '0',
    ]);

    return this.createCSVStream(headers, rows);
  }

  private createCSVStream(headers: string[], rows: string[][]): Readable {
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    return Readable.from([csvContent]);
  }

  private createEmptyCSV(): Readable {
    return Readable.from(['ID,Regular price,Stock\n']);
  }
}