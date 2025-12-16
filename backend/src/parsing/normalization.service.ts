import { Injectable, Logger } from '@nestjs/common';
const levenshtein = require('levenshtein');
const stringSimilarity = require('string-similarity');

export interface ProductSpecs {
  memory?: string;
  color?: string;
  simType?: string;
  model?: string;
}

export interface ParsediPhoneProduct {
  name: string;
  price: number;
  memory?: string;
  color?: string;
  simType?: string;
  model?: string;
}

@Injectable()
export class NormalizationService {
  private readonly logger = new Logger(NormalizationService.name);

  normalizeProductName(name: string): string {
    if (!name) return '';
    
    return name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ') // Заменяем множественные пробелы на один
      .replace(/[^\w\s\-\/]/g, '') // Удаляем спецсимволы кроме дефиса и слэша
      .replace(/\b(v|version|rev|revision)\b\.?\d*/gi, '') // Удаляем версии
      .replace(/\b(gb|mb|tb)\b/gi, '') // Удаляем единицы измерения
      .trim();
  }

  extractProductSpecs(name: string): ProductSpecs {
    const specs: ProductSpecs = {};
    const normalizedName = name.toLowerCase();

    // Извлечение памяти для iPhone
    const memoryMatch = normalizedName.match(/iphone\s+\d+\s+(\d+)\s*(gb|tb)?/);
    if (memoryMatch) {
      specs.memory = memoryMatch[1];
    }

    // Извлечение цвета
    const colors = [
      'white', 'black', 'blue', 'red', 'green', 'yellow', 'pink', 'purple',
      'space black', 'space gray', 'silver', 'gold', 'rose gold', 'sierra blue',
      'alpine green', 'graphite', 'starlight'
    ];
    
    for (const color of colors) {
      if (normalizedName.includes(color)) {
        specs.color = color;
        break;
      }
    }

    // Извлечение типа SIM
    const simMatch = normalizedName.match(/\(([^)]*sim[^)]*)\)/);
    if (simMatch) {
      specs.simType = simMatch[1]
        .replace(/[^a-z0-9\s\+]/gi, '')
        .trim();
    }

    // Извлечение модели
    const modelMatch = normalizedName.match(/(iphone\s+\d+(?:\s*pro\s*max)?)|(iphone\s+\d+\s*pro)|(iphone\s+\d+)/);
    if (modelMatch) {
      specs.model = modelMatch[0].replace(/\s+/g, ' ').trim();
    }

    return specs;
  }

  calculateSimilarity(str1: string, str2: string): number {
    if (!str1 || !str2) return 0;

    const normalized1 = this.normalizeProductName(str1);
    const normalized2 = this.normalizeProductName(str2);

    // Используем комбинацию Levenshtein и string similarity
    const levenshteinDistance = levenshtein(normalized1, normalized2);
    const maxLength = Math.max(normalized1.length, normalized2.length);
    const levenshteinSimilarity = 1 - levenshteinDistance / maxLength;

    const stringSimResult = stringSimilarity.compareTwoStrings(normalized1, normalized2);

    // Возвращаем среднее значение для более точного результата
    return (levenshteinSimilarity + stringSimResult) / 2;
  }

  parseiPhoneLine(line: string): ParsediPhoneProduct | null {
    if (!line || line.trim().length === 0) return null;

    // Пропускаем служебные строки
    if (line.toLowerCase().includes('iphone') === false) return null;

    // Ищем последнее число в строке - это цена
    const priceMatch = line.match(/(\d+(?:\.\d+)?)\s*$/);
    if (!priceMatch) return null;

    const price = parseFloat(priceMatch[1]);
    const namePart = line.substring(0, line.lastIndexOf(priceMatch[1])).trim();

    if (!namePart) return null;

    const specs = this.extractProductSpecs(namePart);

    return {
      name: namePart,
      price,
      memory: specs.memory,
      color: specs.color,
      simType: specs.simType,
      model: specs.model,
    };
  }

  isValidProductLine(line: string): boolean {
    if (!line || line.trim().length === 0) return false;
    
    // Проверяем, что строка содержит цену
    const hasPrice = /\d+(?:\.\d+)?\s*$/.test(line.trim());
    if (!hasPrice) return false;

    // Проверяем, что строка содержит название продукта
    const namePart = line.replace(/\d+(?:\.\d+)?\s*$/, '').trim();
    return namePart.length > 3; // Минимальная длина названия
  }
}