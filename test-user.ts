import prisma from "./src/lib/prisma.js";

async function main() {
  const user = await prisma.user.create({
    data: {
      name: "Teste",
      email: `teste${Date.now()}@email.com`,
      password: "123456",
    },
  });

  console.log(user);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
