import { PrismaClient, Prisma } from "../app/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

//Exmplo de criar seeds
// async function main() {
//   await prisma.specialties.createMany({
//     data: [
//       { name: "TCC" },
//       { name: "INFANTIL" },
//       { name: "CASAL" },
//       { name: "DEPRESSAO" },
//       { name: "TRANSTORNOS_ALIMENTARES" },
//       { name: "TRANSTORNOS_DE_PERSONALIDADE" },
//       { name: "TRANSTORNOS_DE_ESTRESSE" },
//       { name: "TRANSTORNOS_DE_ANSIEDADE" },
//     ],
//     skipDuplicates: true,
//   });
//   console.log("Specialties seeded successfully.");
// }

// main()
//   .catch((e) => {
//     console.error(e);
//     process.exit(1);
//   })
//   .finally(async () => {
//     await prisma.$disconnect();
//   });
