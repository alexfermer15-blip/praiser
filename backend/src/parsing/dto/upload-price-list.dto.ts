import { IsString, IsEnum, IsOptional } from 'class-validator';

export class UploadPriceListDto {
  @IsEnum(['tabular', 'text'])
  mode: 'tabular' | 'text';

  @IsOptional()
  @IsString()
  description?: string;
}