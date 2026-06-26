import { prisma } from "../lib/prisma.js";

export class PsychologistService {
  async findAll() {
    return prisma.psychologists.findMany({
      include: {
        user: true,
        specialties: {
          include: {
            specialty: true,
          },
        },
        address: true,

        reviews: {
          include: {
            user: true,
          },
        },
        favoritedBy: {
          include: {
            user: true,
          },
        },
        appointments: {
          include: {
            user: true,
          },
        },
      },
    });
  }
}

export default PsychologistService;
