import { Controller, Get, Post, Body, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PricingService, PricingInput, PricingResult } from './pricing.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreatePricingRuleDto } from './dto/create-pricing-rule.dto';
import { UpdatePricingRuleDto } from './dto/update-pricing-rule.dto';

@ApiTags('pricing')
@Controller('pricing')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PricingController {
  constructor(private readonly pricingService: PricingService) {}

  @Post('apply')
  @ApiOperation({ summary: 'Apply pricing to a price' })
  async applyPricing(@Body() input: PricingInput): Promise<PricingResult> {
    return this.pricingService.applyPricing(input);
  }

  @Get('rules')
  @ApiOperation({ summary: 'Get all pricing rules' })
  async getPricingRules(@Param('supplierId') supplierId?: number) {
    return this.pricingService.getPricingRules(supplierId);
  }

  @Post('rules')
  @ApiOperation({ summary: 'Create pricing rule' })
  async createPricingRule(@Body() createPricingRuleDto: CreatePricingRuleDto) {
    return this.pricingService.createPricingRule(createPricingRuleDto);
  }

  @Post('rules/:id')
  @ApiOperation({ summary: 'Update pricing rule' })
  async updatePricingRule(
    @Param('id') id: number,
    @Body() updatePricingRuleDto: UpdatePricingRuleDto,
  ) {
    return this.pricingService.updatePricingRule(id, updatePricingRuleDto);
  }

  @Delete('rules/:id')
  @ApiOperation({ summary: 'Delete pricing rule' })
  async deletePricingRule(@Param('id') id: number) {
    return this.pricingService.deletePricingRule(id);
  }
}