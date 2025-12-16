import { Injectable, Logger } from '@nestjs/common';
import { NormalizationService, ParsediPhoneProduct } from '../normalization.service';

export interface ProductInput {
  name_raw: string;
  name_normalized: string;
  price_usd: number;
  memory?: string;
  color?: string;
  sim_type?: string;
}

@Injectable()
export class TextPriceParser {
  private readonly logger = new Logger(TextPriceParser.name);

  constructor(private readonly normalisationService: NormalizationService) {}

  async parseTextPrice(text: string, supplierId: number): Promise<ProductInput[]> {
    const lines = text.split('\n');
    const products: ProductInput[] = [];

    for (const line of lines) {
      const parsedProduct = this.normalisationService.parseiPhoneLine(line);
      
      if (parsedProduct && this.normalisationService.isValidProductLine(line)) {
        const productInput: ProductInput = {
          name_raw: parsedProduct.name,
          name_normalized: this.normalisationService.normalizeProductName(parsedProduct.name),
          price_usd: parsedProduct.price,
        };

        // Добавляем спецификации если есть
        if (parsedProduct.memory) {
          productInput.memory = parsedProduct.memory;
        }
        if (parsedProduct.color) {
          productInput.color = parsedProduct.color;
        }
        if (parsedProduct.simType) {
          productInput.sim_type = parsedProduct.simType;
        }

        products.push(productInput);
      }
    }

    this.logger.log(`Parsed ${products.length} products from text price list`);
    return products;
  }

  async parseAppleiPhoneFormat(text: string): Promise<ProductInput[]> {
    return this.parseTextPrice(text, 0); // supplierId будет установлен позже
  }

  // Парсинг общих текстовых прайсов (не только iPhone)
  async parseGenericTextFormat(text: string): Promise<ProductInput[]> {
    const lines = text.split('\n');
    const products: ProductInput[] = [];

    for (const line of lines) {
      if (!this.normalisationService.isValidProductLine(line)) {
        continue;
      }

      const parsedProduct = this.parseGenericLine(line);
      if (parsedProduct) {
        products.push(parsedProduct);
      }
    }

    return products;
  }

  private parseGenericLine(line: string): ProductInput | null {
    // Ищем последнее число в строке - это цена
    const priceMatch = line.match(/(\d+(?:\.\d+)?)\s*$/);
    if (!priceMatch) return null;

    const price = parseFloat(priceMatch[1]);
    const namePart = line.substring(0, line.lastIndexOf(priceMatch[1])).trim();

    if (!namePart || namePart.length < 3) return null;

    return {
      name_raw: namePart,
      name_normalized: this.normalisationService.normalizeProductName(namePart),
      price_usd: price,
    };
  }
}