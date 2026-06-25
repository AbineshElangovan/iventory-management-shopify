require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();

async function main() {
  const productCount = await p.product.count();
  const logCount = await p.inventoryLog.count();
  console.log('Products:', productCount);
  console.log('InventoryLogs:', logCount);
  
  if (productCount > 0) {
    const products = await p.product.findMany({ take: 3, orderBy: { createdAt: 'desc' } });
    console.log('Sample products:', JSON.stringify(products, null, 2));
  }
}

main().catch(console.error).finally(() => p.$disconnect());
