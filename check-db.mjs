import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
const count = await p.product.count();
const invCount = await p.inventoryLog.count();
console.log('Products:', count);
console.log('InventoryLogs:', invCount);
if (count > 0) {
  const products = await p.product.findMany({ take: 3, include: { inventoryLogs: { take: 2 } } });
  console.log(JSON.stringify(products, null, 2));
}
await p.$disconnect();
