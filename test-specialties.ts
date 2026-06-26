import prisma from "./src/lib/prisma.js";

async function main() {}
main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
