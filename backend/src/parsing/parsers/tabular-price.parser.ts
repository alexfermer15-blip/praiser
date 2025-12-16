import { Injectable, Logger } from '@nestjs/common';
import * as XLSX from 'xlsx';
import { NormalizationService } from '../normalization.service';
import { ProductInput } from './text-price.parser';

export interface MappedData {
  name?: string;
  price?: number;
  sku?: string;
  stock?: number;
  category?: string;
}

@Injectable()
export class TabularPriceParser {
  private readonly logger = new Logger(TabularPriceParser.name);

  constructor(private readonly normalisationService: NormalizationService) {}

  async parseTabularPrice(filePath: string, supplierId: number): Promise<ProductInput[]> {
    try {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0]; // Берем первый лист
      const worksheet = workbook.Sheets[sheetName];
      const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

      const products: ProductInput[] = [];
      
      // Пропускаем заголовок (первую строку)
      for (let i = 1; i < data.length; i++) {
        const row = data[i] as any[];
        if (this.isValidRow(row)) {
          const product = this.parseRow(row);
          if (product) {
            products.push(product);
          }
        }
      }

      this.logger.log(`Parsed ${products.length} products from tabular price list`);
      return products;
    } catch (error) {
      this.logger.error('Error parsing tabular price list', error);
      throw error;
    }
  }

  async parseCSV(filePath: string, supplierId: number): Promise<ProductInput[]> {
    // CSV парсинг будет реализован позже
    this.logger.warn('CSV parsing not implemented yet, falling back to XLSX parsing');
    return this.parseTabularPrice(filePath, supplierId);
  }

  mapColumns(data: any[][], mappings: any[]): MappedData[] {
    const mappedData: MappedData[] = [];
    
    for (let i = 1; i < data.length; i++) { // Пропускаем заголовок
      const row = data[i] as any[];
      const mappedRow: MappedData = {};
      
      for (const mapping of mappings) {
        const columnIndex = this.findColumnIndex(data[0] as any[], mapping.supplierColumn);
        if (columnIndex !== -1 && row[columnIndex] !== undefined) {
          let value = row[columnIndex];
          
          // Применяем правила преобразования если есть
          if (mapping.rulesJson) {
            value = this.applyTransformationRules(value, mapping.rulesJson);
          }
          
          // Конвертируем тип данных
          switch (mapping.dataType) {
            case 'number':
              value = parseFloat(value) || 0;
              break;
            case 'string':
              value = String(value).trim();
              break;
          }
          
          (mappedRow as any)[mapping.field] = value;
        }
      }
      
      if (mappedRow.name && mappedRow.price) {
        mappedData.push(mappedRow);
      }
    }
    
    return mappedData;
  }

  private isValidRow(row: any[]): boolean {
    if (!row || row.length === 0) return false;
    
    // Проверяем, что есть хотя бы название и цена
    const hasName = row.some(cell => cell && String(cell).trim().length > 0);
    const hasPrice = row.some(cell => cell && !isNaN(parseFloat(cell)));
    
    return hasName && hasPrice;
  }

  private parseRow(row: any[]): ProductInput | null {
    if (!row || row.length < 2) return null;

    // Простая логика: первая колонка - название, вторая - цена
    const name = String(row[0] || '').trim();
    const price = parseFloat(String(row[1] || '0'));

    if (!name || !price || price <= 0) return null;

    return {
      name_raw: name,
      name_normalized: this.normalisationService.normalizeProductName(name),
      price_usd: price,
    };
  }

  private findColumnIndex(headers: any[], columnName: string): number {
    return headers.findIndex(header => 
      String(header).trim().toLowerCase() === columnName.toLowerCase()
    );
  }

  private applyTransformationRules(value: any, rules: any): any {
    if (!rules || typeof value !== 'string') return value;
    
    let result: any = String(value);
    
    // Применяем regex правила
    if (rules.regex) {
      const regex = new RegExp(rules.regex.pattern, rules.regex.flags || 'gi');
      result = result.replace(regex, rules.regex.replacement || '');
    }
    
    // Применяем trim
    if (rules.trim !== false) {
      result = result.trim();
    }
    
    // Применяем multiply
    if (rules.multiply && !isNaN(rules.multiply)) {
      const numValue = parseFloat(result);
      if (!isNaN(numValue)) {
        result = numValue * rules.multiply;
      }
    }
    
    return result;
  }
}