import { IsString, IsEnum } from 'class-validator';

export class CreateSiteDto {
  @IsString()
  name: string;

  @IsEnum(['woo', 'bitrix'])
  type: 'woo' | 'bitrix';
}