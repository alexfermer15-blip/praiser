import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...');

  // Создаем поставщиков
  const appleSupplier = await prisma.supplier.create({
    data: {
      name: 'Apple Distributor',
      defaultCurrency: 'USD',
    },
  });

  const garminSupplier = await prisma.supplier.create({
    data: {
      name: 'Garmin Official',
      defaultCurrency: 'USD',
    },
  });

  console.log('✅ Поставщики созданы');

  // Создаем сайты
  const wooSite = await prisma.site.create({
    data: {
      name: 'iStore BY',
      type: 'woo',
    },
  });

  const bitrixSite = await prisma.site.create({
    data: {
      name: 'TechShop',
      type: 'bitrix',
    },
  });

  console.log('✅ Сайты созданы');

  // Создаем правила ценообразования
  await prisma.pricingRule.createMany({
    data: [
      {
        name: 'Базовая наценка 15%',
        supplierId: appleSupplier.id,
        priceMinByn: 0,
        priceMaxByn: 1000,
        marginType: 'percent',
        marginValue: 15,
        priority: 100,
      },
      {
        name: 'Средняя наценка 10%',
        supplierId: appleSupplier.id,
        priceMinByn: 1000,
        priceMaxByn: 2000,
        marginType: 'percent',
        marginValue: 10,
        priority: 100,
      },
      {
        name: 'Высокая цена наценка 5%',
        supplierId: appleSupplier.id,
        priceMinByn: 2000,
        marginType: 'percent',
        marginValue: 5,
        priority: 100,
      },
      {
        name: 'Garmin базовая наценка 20%',
        supplierId: garminSupplier.id,
        marginType: 'percent',
        marginValue: 20,
        priority: 100,
      },
    ],
  });

  console.log('✅ Правила ценообразования созданы');

  // Создаем маппинг для табличных прайсов (Garmin)
  await prisma.supplierMapping.createMany({
    data: [
      {
        supplierId: garminSupplier.id,
        supplierColumn: 'Unnamed: 0',
        field: 'name',
        dataType: 'string',
      },
      {
        supplierId: garminSupplier.id,
        supplierColumn: 'Unnamed: 1',
        field: 'price',
        dataType: 'number',
      },
    ],
  });

  console.log('✅ Маппинг колонок создан');

  // Создаем товары Apple
  const appleProducts = [
    {
      nameRaw: 'Apple iPhone 15 128GB Blue',
      nameNormalized: 'apple iphone 15 128gb blue',
      memory: '128',
      color: 'Blue',
      simType: '1Sim',
      priceUsd: 799,
      priceByn: 2596.75,
      marginType: 'percent' as const,
      marginValue: 10,
      finalPriceByn: 2856.43,
      stock: 50,
    },
    {
      nameRaw: 'Apple iPhone 15 Pro 256GB Natural Titanium',
      nameNormalized: 'apple iphone 15 pro 256gb natural titanium',
      memory: '256',
      color: 'Natural Titanium',
      simType: '1Sim+eSim',
      priceUsd: 1199,
      priceByn: 3894.25,
      marginType: 'percent' as const,
      marginValue: 5,
      finalPriceByn: 4088.96,
      stock: 25,
    },
    {
      nameRaw: 'Apple iPhone 14 128GB Starlight',
      nameNormalized: 'apple iphone 14 128gb starlight',
      memory: '128',
      color: 'Starlight',
      simType: '1Sim',
      priceUsd: 699,
      priceByn: 2270.75,
      marginType: 'percent' as const,
      marginValue: 15,
      finalPriceByn: 2611.36,
      stock: 30,
    },
  ];

  for (const product of appleProducts) {
    await prisma.product.create({
      data: {
        supplierId: appleSupplier.id,
        ...product,
      },
    });
  }

  // Создаем товары Garmin
  const garminProducts = [
    {
      nameRaw: 'Garmin Forerunner 265',
      nameNormalized: 'garmin forerunner 265',
      priceUsd: 449.99,
      priceByn: 1461.47,
      marginType: 'percent' as const,
      marginValue: 20,
      finalPriceByn: 1753.76,
      stock: 15,
    },
    {
      nameRaw: 'Garmin Fenix 7 Sapphire Solar',
      nameNormalized: 'garmin fenix 7 sapphire solar',
      priceUsd: 699.99,
      priceByn: 2272.47,
      marginType: 'percent' as const,
      marginValue: 20,
      finalPriceByn: 2726.96,
      stock: 8,
    },
  ];

  for (const product of garminProducts) {
    await prisma.product.create({
      data: {
        supplierId: garminSupplier.id,
        ...product,
      },
    });
  }

  console.log('✅ Товары созданы');

  // Создаем товары сайтов
  const siteProducts = [
    {
      siteId: wooSite.id,
      externalId: '123',
      name: 'Apple iPhone 15 128GB Blue',
      nameNormalized: 'apple iphone 15 128gb blue',
      price: 2856.43,
      stock: 45,
      sku: 'IPHONE15-128-BLUE',
    },
    {
      siteId: wooSite.id,
      externalId: '124',
      name: 'Garmin Forerunner 265',
      nameNormalized: 'garmin forerunner 265',
      price: 1753.76,
      stock: 12,
      sku: 'FORERUNNER265',
    },
    {
      siteId: bitrixSite.id,
      externalId: '456',
      name: 'Apple iPhone 15 Pro 256GB Natural Titanium',
      nameNormalized: 'apple iphone 15 pro 256gb natural titanium',
      price: 4088.96,
      stock: 20,
      sku: 'IPHONE15PRO-256-TITANIUM',
    },
  ];

  const createdSiteProducts = [];
  for (const product of siteProducts) {
    const created = await prisma.siteProduct.create({
      data: product,
    });
    createdSiteProducts.push(created);
  }

  console.log('✅ Товары сайтов созданы');

  // Создаем связи товаров
  await prisma.productLink.createMany({
    data: [
      {
        siteProductId: createdSiteProducts[0].id,
        productId: 1, // Apple iPhone 15 128GB Blue
        siteId: wooSite.id,
        matchType: 'auto_name',
        confidence: 0.95,
      },
      {
        siteProductId: createdSiteProducts[1].id,
        productId: 4, // Garmin Forerunner 265
        siteId: wooSite.id,
        matchType: 'auto_name',
        confidence: 0.92,
      },
      {
        siteProductId: createdSiteProducts[2].id,
        productId: 2, // Apple iPhone 15 Pro 256GB
        siteId: bitrixSite.id,
        matchType: 'auto_name',
        confidence: 0.88,
      },
    ],
  });

  console.log('✅ Связи товаров созданы');

  // Создаем профили экспорта
  await prisma.exportProfile.createMany({
    data: [
      {
        siteId: wooSite.id,
        name: 'WooCommerce Prices',
        type: 'woo_prices_csv',
        settingsJson: JSON.stringify({
          delimiter: ',',
          encoding: 'utf-8',
          includeHeaders: true,
        }),
      },
      {
        siteId: bitrixSite.id,
        name: 'Bitrix Prices',
        type: 'bitrix_prices_csv',
        settingsJson: JSON.stringify({
          delimiter: ';',
          encoding: 'utf-8',
          includeHeaders: true,
        }),
      },
    ],
  });

  console.log('✅ Профили экспорта созданы');

  // Создаем маппинг экспорта
  const wooProfile = await prisma.exportProfile.findFirst({
    where: { type: 'woo_prices_csv' },
  });
  const bitrixProfile = await prisma.exportProfile.findFirst({
    where: { type: 'bitrix_prices_csv' },
  });

  if (wooProfile) {
    await prisma.exportMapping.createMany({
      data: [
        {
          exportProfileId: wooProfile.id,
          fieldInternal: 'external_id',
          fieldExternal: 'ID',
        },
        {
          exportProfileId: wooProfile.id,
          fieldInternal: 'final_price_byn',
          fieldExternal: 'Regular price',
        },
        {
          exportProfileId: wooProfile.id,
          fieldInternal: 'stock',
          fieldExternal: 'Stock',
        },
      ],
    });
  }

  if (bitrixProfile) {
    await prisma.exportMapping.createMany({
      data: [
        {
          exportProfileId: bitrixProfile.id,
          fieldInternal: 'external_id',
          fieldExternal: 'ID',
        },
        {
          exportProfileId: bitrixProfile.id,
          fieldInternal: 'final_price_byn',
          fieldExternal: 'PRICE',
        },
        {
          exportProfileId: bitrixProfile.id,
          fieldInternal: 'stock',
          fieldExternal: 'QUANTITY',
        },
      ],
    });
  }

  console.log('✅ Маппинг экспорта создан');

  // Создаем пользователя бота для демонстрации
  try {
    await prisma.botUser.create({
      data: {
        telegramUserId: 987654321,
        apiToken: 'demo-api-token-12345',
      },
    });
    console.log('✅ Пользователь бота создан');
  } catch (error: any) {
    if (error.code === 'P2002') {
      console.log('⚠️ Пользователь бота уже существует');
    } else {
      throw error;
    }
  }

  console.log('🎉 База данных успешно заполнена демонстрационными данными!');
  console.log('');
  console.log('📊 Создано:');
  console.log(`   - Поставщиков: 2`);
  console.log(`   - Сайтов: 2`);
  console.log(`   - Товаров поставщиков: 5`);
  console.log(`   - Товаров сайтов: 3`);
  console.log(`   - Связей товаров: 3`);
  console.log(`   - Правил ценообразования: 4`);
  console.log(`   - Профилей экспорта: 2`);
  console.log('');
  console.log('🔑 API токен для бота: demo-api-token-12345');
  console.log('🤖 Telegram User ID для бота: 987654321');
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы данных:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });