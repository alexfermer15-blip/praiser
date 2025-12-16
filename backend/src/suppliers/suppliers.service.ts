import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class SuppliersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSupplierDto: any) {
    // @ts-ignore
    return this.prisma.supplier.create({
      data: createSupplierDto,
    });
  }

  async findAll() {
    // @ts-ignore
    return this.prisma.supplier.findMany({
      include: {
        products: true,
        supplierMappings: true,
        pricingRules: true,
      },
    });
  }

  async findOne(id: number) {
    // @ts-ignore
    return this.prisma.supplier.findUnique({
      where: { id },
      include: {
        products: true,
        supplierMappings: true,
        pricingRules: true,
      },
    });
  }

  async update(id: number, updateSupplierDto: any) {
    // @ts-ignore
    return this.prisma.supplier.update({
      where: { id },
      data: updateSupplierDto,
    });
  }

  async remove(id: number) {
    // @ts-ignore
    return this.prisma.supplier.delete({
      where: { id },
    });
  }
}