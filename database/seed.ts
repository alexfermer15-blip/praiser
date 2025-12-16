import { PrismaClient } from '@prisma/client';
import { products, suppliers, sites, pricingRules, siteProducts } from './seed-data';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  try {
    // Очищаем базу данных
    await prisma.product.deleteMany();
    await prisma.supplier.deleteMany();
    await prisma.site.deleteMany();
    await prisma.pricingRule.deleteMany();
    await prisma.siteProduct.deleteMany();
    await prisma.productLink.deleteMany();

    console.log('🗑️ Database cleared');

    // Создаем поставщиков
    for (const supplier of suppliers) {
      await prisma.supplier.create({
        data: supplier,
      });
    }
    console.log(`✅ Created ${suppliers.length} suppliers`);

    // Создаем сайты
    for (const site of sites) {
      await prisma.site.create({
        data: site,
      });
    }
    console.log(`✅ Created ${sites.length} sites`);

    // Создаем правила ценообразования
    for (const rule of pricingRules) {
      await prisma.pricingRule.create({
        data: rule,
      });
    }
    console.log(`✅ Created ${pricingRules.length} pricing rules`);

    // Создаем товары поставщиков
    for (const product of products) {
      await prisma.product.create({
        data: product,
      });
    }
    console.log(`✅ Created ${products.length} products`);

    // Создаем товары сайтов
    for (const siteProduct of siteProducts) {
      await prisma.siteProduct.create({
        data: siteProduct,
      });
    }
    console.log(`✅ Created ${siteProducts.length} site products`);

    console.log('🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main()
  .catch((error) => {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  });