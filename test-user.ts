import { prisma } from "./src/lib/prisma.js";

async function main() {
  const admin = await prisma.user.create({
    data: {
      name: "admin",
      email: "admin@admin.com",
      password: "1234",
      role: "ADMIN",
      gender: "OTHER",
    },
  });

  const patient = await prisma.user.create({
    data: {
      name: "Alex",
      email: "patient@patient.com",
      password: "1234",
      role: "PATIENT",
      gender: "FEMALE",
    },
  });

  const psychologistUser = await prisma.user.create({
    data: {
      name: "Mayk",
      email: "psy@psy.com",
      password: "1234",
      role: "PSYCHOLOGIST",
      gender: "MALE",
    },
  });

  const asiedade = await prisma.specialties.create({
    data: {
      name: "TRANSTORNOS_DE_ANSIEDADE",
      description:
        "Transtornos de ansiedade são condições de saúde mental caracterizadas por sentimentos intensos de medo, preocupação e apreensão que podem interferir na vida diária.",
    },
  });

  const depressao = await prisma.specialties.create({
    data: {
      name: "DEPRESSAO",
      description:
        "A depressão é um transtorno de humor que causa sentimentos persistentes de tristeza e perda de interesse, afetando a forma como a pessoa se sente, pensa e lida com as atividades diárias.",
    },
  });

  const tcc = await prisma.specialties.create({
    data: {
      name: "TCC",
      description:
        "A Terapia Cognitivo-Comportamental (TCC) é uma abordagem de tratamento psicológico que ajuda as pessoas a identificar e modificar padrões de pensamento e comportamento negativos, promovendo mudanças positivas na forma como se sentem e agem.",
    },
  });

  const psychologist = await prisma.psychologists.create({
    data: {
      userId: psychologistUser.id,
      crp: "06/123456",
      bio: "Sou psicólogo com experiência em terapia cognitivo-comportamental, ajudando pacientes a superar desafios emocionais e melhorar sua qualidade de vida.",
      attendenceType: "BOTH",
      verified: true,
      photoUrl: "https://example.com/photo.jpg",
    },
  });

  await prisma.psychologistSpecialty.createMany({
    data: [
      { psychologistId: psychologist.id, specialtyId: asiedade.id },
      { psychologistId: psychologist.id, specialtyId: depressao.id },
    ],
  });

  await prisma.psychologistAddress.create({
    data: {
      psychologistId: psychologist.id,
      street: "Rua das Flores",
      number: "123",
      city: "São Paulo",
      state: "SP",
      zipCode: "01234-567",
      neighborhood: "Jardim das Rosas",
    },
  });

  await prisma.favorites.create({
    data: {
      userId: patient.id,
      psychologistId: psychologist.id,
    },
  });

  await prisma.appointments.create({
    data: {
      userId: patient.id,
      psychologistId: psychologist.id,
      appointmentDate: new Date("2024-07-01T10:00:00Z"),
      status: "CONFIRMED",
    },
  });

  await prisma.reviews.create({
    data: {
      userId: patient.id,
      psychologistId: psychologist.id,
      rating: 5,
      comment: "Excelente atendimento, muito atencioso e profissional.",
    },
  });
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
