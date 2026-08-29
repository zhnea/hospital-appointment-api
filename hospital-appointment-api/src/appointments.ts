import { prisma } from './lib/prisma';
import { Appointment, Prisma } from '@prisma/client';

export type AppointmentWithRelations = Prisma.AppointmentGetPayload<{
  include: { patient: true; doctor: true };
}>;

export async function bookAppointment(
  patientId: number,
  doctorId: number,
  appointmentDate: Date
): Promise<AppointmentWithRelations> {
  return await prisma.appointment.create({
    data: {
      appointmentDate,
      patient: { connect: { id: patientId } },
      doctor: { connect: { id: doctorId } },
    },
    include: { patient: true, doctor: true },
  });
}

export async function getAppointmentFull(id: number): Promise<AppointmentWithRelations | null> {
  return await prisma.appointment.findUnique({
    where: { id },
    include: { patient: true, doctor: true },
  });
}

export async function getDoctorUpcomingAppointments(doctorId: number): Promise<Appointment[]> {
  return await prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: { gte: new Date() },
    },
    orderBy: { appointmentDate: 'asc' },
  });
}

export async function setAppointmentStatus(id: number, status: string): Promise<Appointment> {
  return await prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(patientId: number): Promise<Prisma.BatchPayload> {
  return await prisma.appointment.updateMany({
    where: { patientId },
    data: { status: 'CANCELLED' },
  });
}

export async function deleteAppointment(id: number): Promise<Appointment> {
  return await prisma.appointment.delete({ where: { id } });
}