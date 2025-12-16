import { IsNumber } from 'class-validator';

export class AutoMatchDto {
  @IsNumber()
  siteId: number;

  @IsNumber()
  supplierId: number;
}