/*
  Warnings:

  - You are about to drop the `_PsycologistSpecialties` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_PsycologistSpecialties" DROP CONSTRAINT "_PsycologistSpecialties_A_fkey";

-- DropForeignKey
ALTER TABLE "_PsycologistSpecialties" DROP CONSTRAINT "_PsycologistSpecialties_B_fkey";

-- DropTable
DROP TABLE "_PsycologistSpecialties";

-- CreateTable
CREATE TABLE "psychologist_specialties" (
    "id" TEXT NOT NULL,
    "psychologistId" TEXT NOT NULL,
    "specialtyId" TEXT NOT NULL,
    "createAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updateAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "psychologist_specialties_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "psychologist_specialties_psychologistId_specialtyId_key" ON "psychologist_specialties"("psychologistId", "specialtyId");

-- AddForeignKey
ALTER TABLE "psychologist_specialties" ADD CONSTRAINT "psychologist_specialties_psychologistId_fkey" FOREIGN KEY ("psychologistId") REFERENCES "psychologists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "psychologist_specialties" ADD CONSTRAINT "psychologist_specialties_specialtyId_fkey" FOREIGN KEY ("specialtyId") REFERENCES "specialties"("id") ON DELETE CASCADE ON UPDATE CASCADE;
