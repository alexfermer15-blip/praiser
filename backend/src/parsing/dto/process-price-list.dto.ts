import { IsString, IsNumber, IsEnum } from 'class-validator';

export class ProcessPriceListDto {
  @IsNumber()
  supplierId: number;

  @IsString()
  filePath: string;

  @IsEnum(['tabular', 'text'])
  mode: 'tabular' | 'text';
}