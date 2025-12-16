import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class ExchangeRateService {
  private readonly logger = new Logger(ExchangeRateService.name);
  private cachedRate: number | null = null;
  private lastUpdate: Date | null = null;
  private readonly CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 часа в миллисекундах

  constructor(private readonly configService: ConfigService) {}

  async getUsdToBynRate(): Promise<number> {
    // Проверяем, есть ли валидный кэш
    if (this.isCacheValid()) {
      this.logger.log('Using cached USD to BYN rate');
      return this.cachedRate!;
    }

    try {
      this.logger.log('Fetching fresh USD to BYN rate from NBRB API');
      
      const apiUrl = this.configService.get<string>('NBRB_API_URL') || 
        'https://api.nbrb.by/exrates/rates/USD?parammode=2';
      
      const response = await axios.get(apiUrl);
      const rate = response.data.Cur_OfficialRate;
      
      if (typeof rate === 'number' && rate > 0) {
        this.cachedRate = rate;
        this.lastUpdate = new Date();
        this.logger.log(`Successfully fetched USD to BYN rate: ${rate}`);
        return rate;
      } else {
        throw new Error('Invalid rate format received from NBRB API');
      }
    } catch (error) {
      this.logger.error('Failed to fetch USD to BYN rate', error);
      
      // Если есть кэш, возвращаем его даже если просрочен
      if (this.cachedRate) {
        this.logger.warn('Using stale cached rate due to API failure');
        return this.cachedRate;
      }
      
      // Резервный курс
      this.logger.warn('Using fallback USD to BYN rate: 3.3');
      return 3.3;
    }
  }

  private isCacheValid(): boolean {
    if (!this.cachedRate || !this.lastUpdate) {
      return false;
    }
    
    const now = new Date();
    const timeDiff = now.getTime() - this.lastUpdate.getTime();
    return timeDiff < this.CACHE_DURATION;
  }

  async forceRefresh(): Promise<number> {
    this.logger.log('Force refreshing exchange rate');
    this.cachedRate = null;
    this.lastUpdate = null;
    return this.getUsdToBynRate();
  }

  getCachedRate(): { rate: number | null; lastUpdate: Date | null } {
    return {
      rate: this.cachedRate,
      lastUpdate: this.lastUpdate,
    };
  }
}