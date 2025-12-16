import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class SitesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSiteDto: any) {
    // @ts-ignore
    return this.prisma.site.create({
      data: createSiteDto,
    });
  }

  async findAll() {
    // @ts-ignore
    return this.prisma.site.findMany({
      include: {
        siteProducts: true,
        productLinks: true,
        exportProfiles: true,
      },
    });
  }

  async findOne(id: number) {
    // @ts-ignore
    return this.prisma.site.findUnique({
      where: { id },
      include: {
        siteProducts: true,
        productLinks: true,
        exportProfiles: true,
      },
    });
  }
}