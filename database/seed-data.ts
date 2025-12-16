// Демо-данные для инициализации базы данных

export const suppliers = [
  {
    id: 1,
    name: 'Apple Supplier',
    defaultCurrency: 'USD',
  },
  {
    id: 2,
    name: 'Garmin Supplier',
    defaultCurrency: 'USD',
  },
];

export const sites = [
  {
    id: 1,
    name: 'Demo WooCommerce Store',
    type: 'woo',
  },
  {
    id: 2,
    name: 'Demo Bitrix Site',
    type: 'bitrix',
  },
];

export const pricingRules = [
  {
    id: 1,
    name: 'Базовая наценка 10%',
    supplierId: null,
    priceMinByn: null,
    priceMaxByn: null,
    marginType: 'percent',
    marginValue: 10,
    priority: 100,
  },
  {
    id: 2,
    name: 'Высокая наценка 25%',
    supplierId: null,
    priceMinByn: 100,
    priceMaxByn: null,
    marginType: 'percent',
    marginValue: 25,
    priority: 200,
  },
  {
    id: 3,
    name: 'Фиксированная наценка 50 BYN',
    supplierId: null,
    priceMinByn: null,
    priceMaxByn: 50,
    marginType: 'fixed',
    marginValue: 50,
    priority: 50,
  },
];

export const products = [
  {
    id: 1,
    supplierId: 1,
    supplierSku: 'IPHONE15-256-WHITE',
    nameRaw: 'Apple iPhone 15 256 White (1Sim+eSim)',
    nameNormalized: 'apple iphone 15 256 white esim',
    priceUsd: 999,
    priceByn: 3297,
    marginType: 'percent',
    marginValue: 10,
    finalPriceByn: 362.7,
    memory: '256',
    color: 'White',
    simType: '1Sim+eSim',
    currencyOriginal: 'USD',
  },
  {
    id: 2,
    supplierId: 1,
    supplierSku: 'IPHONE15-512-BLACK',
    nameRaw: 'Apple iPhone 15 512 Black',
    nameNormalized: 'apple iphone 15 512 black',
    priceUsd: 1199,
    priceByn: 395.67,
    marginType: 'percent',
    marginValue: 10,
    finalPriceByn: 435.24,
    memory: '512',
    color: 'Black',
    simType: null,
    currencyOriginal: 'USD',
  },
  {
    id: 3,
    supplierId: 2,
    supplierSku: 'FORERUNNER-955-BLACK',
    nameRaw: 'Garmin Forerunner 955 Black',
    nameNormalized: 'garmin forerunner 955 black',
    priceUsd: 450,
    priceByn: 1485,
    marginType: 'fixed',
    marginValue: 50,
    finalPriceByn: 1535,
    currencyOriginal: 'USD',
  },
];

export const siteProducts = [
  {
    id: 1,
    siteId: 1,
    externalId: '123',
    name: 'Apple iPhone 15 256GB White',
    nameNormalized: 'apple iphone 15 256gb white',
    price: 1299.99,
    stock: 10,
    sku: 'IPHONE15-256-WHITE',
  },
  {
    id: 2,
    siteId: 1,
    externalId: '124',
    name: 'Apple iPhone 15 512GB Black',
    nameNormalized: 'apple iphone 15 512gb black',
    price: 1499.99,
    stock: 5,
    sku: 'IPHONE15-512-BLACK',
  },
  {
    id: 3,
    siteId: 2,
    externalId: '1001',
    name: 'Garmin Forerunner 955',
    nameNormalized: 'garmin forerunner 955',
    price: 899.99,
    stock: 15,
    sku: 'FORERUNNER-955-BLACK',
  },
  {
    id: 4,
    siteId: 2,
    externalId: '1002',
    name: 'Samsung Galaxy Watch 5',
    nameNormalized: 'samsung galaxy watch 5',
    price: 299.99,
    stock: 8,
    sku: 'GALAXY-WATCH5',
  },
];