import { prisma } from './lib/prisma';

async function main() {
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  const [drPriya, drVikram] = await Promise.all([
    prisma.doctor.create({
      data: {
        name: 'Dr. Priya Sharma',
        specialty: 'Cardiology',
        email: 'priya.sharma@hospital.io',
      },
    }),
    prisma.doctor.create({
      data: {
        name: 'Dr. Vikram Rao',
        specialty: 'Neurology',
        email: 'vikram.rao@hospital.io',
      },
    }),
  ]);

  const [aditi, rahul] = await Promise.all([
    prisma.patient.create({
      data: {
        firstName: 'Aditi',
        lastName: 'Mehra',
        email: 'aditi@example.com',
        phone: '9876543210',
      },
    }),
    prisma.patient.create({
      data: {
        firstName: 'Rahul',
        lastName: 'Singh',
        email: 'rahul@example.com',
      },
    }),
  ]);

  const firstAppointment = new Date();
  firstAppointment.setDate(firstAppointment.getDate() + 7);
  const secondAppointment = new Date();
  secondAppointment.setDate(secondAppointment.getDate() + 8);

  await prisma.appointment.createMany({
    data: [
      {
        appointmentDate: firstAppointment,
        status: 'SCHEDULED',
        patientId: aditi.id,
        doctorId: drPriya.id,
      },
      {
        appointmentDate: secondAppointment,
        status: 'SCHEDULED',
        patientId: rahul.id,
        doctorId: drVikram.id,
      },
    ],
  });

  console.log('Seed complete:');
  console.log(' Doctors:', 2);
  console.log(' Patients:', 2);
  console.log(' Appointments:', 2);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
