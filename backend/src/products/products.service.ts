import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    // @ts-ignore
    return this.prisma.product.findMany({
      include: {
        supplier: true,
        productLinks: true,
      },
    });
  }

  async findOne(id: number) {
    // @ts-ignore
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        supplier: true,
        productLinks: true,
      },
    });
  }
}