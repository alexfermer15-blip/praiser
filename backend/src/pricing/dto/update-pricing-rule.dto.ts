import { IsString, IsNumber, IsEnum, IsOptional, Min, Max } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';
import { CreatePricingRuleDto } from './create-pricing-rule.dto';

export class UpdatePricingRuleDto extends PartialType(CreatePricingRuleDto) {
  @IsOptional()
  @IsString()
  name?: string;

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

  @IsOptional()
  @IsEnum(['percent', 'fixed'])
  margin_type?: 'percent' | 'fixed';

  @IsOptional()
  @IsNumber()
  @Min(0)
  margin_value?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(1000)
  priority?: number;
}