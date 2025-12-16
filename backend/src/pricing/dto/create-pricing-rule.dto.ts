import { IsString, IsNumber, IsEnum, IsOptional, Min, Max } from 'class-validator';

export class CreatePricingRuleDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsNumber()
  supplier_id?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  price_min_byn?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  price_max_byn?: number;

  @IsEnum(['percent', 'fixed'])
  margin_type: 'percent' | 'fixed';

  @IsNumber()
  @Min(0)
  margin_value: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1000)
  priority?: number;
}