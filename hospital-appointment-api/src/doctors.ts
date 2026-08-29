import { prisma } from "./lib/prisma"
import { Doctor } from "@prisma/client"

export async function createDoctor(data: {
  name: string;
  specialty: string;
  email: string;
}): Promise<Doctor> {
  return await prisma.doctor.create({ data });
}

export async function getDoctor(id: number): Promise<Doctor | null> {
  return await prisma.doctor.findUnique({ where: { id } });
}

export async function listDoctorsBySpecialty(specialty: string): Promise<Doctor[]> {
  return await prisma.doctor.findMany({
    where: { specialty: { equals: specialty, mode: 'insensitive' } },
  });
}

export async function deleteDoctor(id: number): Promise<Doctor> {
  return await prisma.doctor.delete({ where: { id } });
}
