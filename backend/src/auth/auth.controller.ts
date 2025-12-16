import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { GenerateApiTokenDto } from './dto/generate-api-token.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('generate-api-token')
  @ApiOperation({ summary: 'Generate API token for Telegram bot' })
  async generateApiToken(@Body() generateApiTokenDto: GenerateApiTokenDto) {
    const apiToken = await this.authService.generateApiToken(
      generateApiTokenDto.telegramUserId,
    );
    
    return {
      apiToken,
      message: 'API token generated successfully',
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user info' })
  async getMe() {
    // В реальном приложении здесь будет логика получения данных пользователя
    return {
      message: 'User authenticated successfully',
    };
  }
}