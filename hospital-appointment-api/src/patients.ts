import { prisma } from './lib/prisma';
import { Patient } from '@prisma/client';

export async function createPatient(data: { firstName: string; lastName: string; email: string; phone?: string }): Promise<Patient> {
  return await prisma.patient.create({ data });
}

export async function getPatient(id: number): Promise<Patient | null> {
  return await prisma.patient.findUnique({ where: { id } });
}

export async function searchPatients(query: string): Promise<Patient[]> {
  return await prisma.patient.findMany({
    where: {
      OR: [
        { firstName: { contains: query, mode: 'insensitive' } },
        { lastName: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
      ],
    },
  });
}

export async function updatePatientPhone(id: number, phone: string): Promise<Patient> {
  return await prisma.patient.update({
    where: { id },
    data: { phone },
  });
}

export async function deletePatient(id: number): Promise<Patient> {
  return await prisma.patient.delete({ where: { id } });
}