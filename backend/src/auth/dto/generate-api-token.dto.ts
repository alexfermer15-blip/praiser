import { IsNumber, IsNotEmpty } from 'class-validator';

export class GenerateApiTokenDto {
  @IsNumber()
  @IsNotEmpty()
  telegramUserId: number;
}