import { createPatient, getPatient, searchPatients, updatePatientPhone, deletePatient } from './patients';
import { createDoctor, getDoctor, listDoctorsBySpecialty, deleteDoctor } from './doctors';
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from './appointments';
import { prisma } from './lib/prisma';

async function runTests() {
  try {
    console.log('--- TESTING DOCTORS ---');
    const doc = await createDoctor({ name: 'Dr. Gregory House', specialty: 'Diagnostics', email: 'house@ppth.com' });
    console.log('Created Doctor:', doc.name);

    const fetchedDoc = await getDoctor(doc.id);
    console.log('Fetched Doctor:', fetchedDoc?.email);

    const specialists = await listDoctorsBySpecialty('Diagnostics');
    console.log('Specialists found:', specialists.length);

    console.log('\n--- TESTING PATIENTS ---');
    const patient = await createPatient({ firstName: 'Arthur', lastName: 'Dent', email: 'arthur@earth.com' });
    console.log('Created Patient:', patient.firstName, patient.lastName);

    const searched = await searchPatients('Arthur');
    console.log('Searched Patients:', searched.length);

    const updatedPatient = await updatePatientPhone(patient.id, '4242424242');
    console.log('Updated Phone:', updatedPatient.phone);

    console.log('\n--- TESTING APPOINTMENTS ---');
    const appointmentDate = new Date(Date.now() + 172800000);
    const appt = await bookAppointment(patient.id, doc.id, appointmentDate);
    console.log('Booked Appt ID:', appt.id, 'with Patient:', appt.patient.firstName, 'and Doctor:', appt.doctor.name);

    const fullAppt = await getAppointmentFull(appt.id);
    console.log('Full Appt Details Status:', fullAppt?.status, 'Patient:', fullAppt?.patient.firstName, fullAppt?.patient.lastName);

    const upcoming = await getDoctorUpcomingAppointments(doc.id);
    console.log('Upcoming Appts for Doctor:', upcoming.length);

    const updatedAppt = await setAppointmentStatus(appt.id, 'COMPLETED');
    console.log('Updated Appt Status:', updatedAppt.status);

    const cancelledCount = await cancelAllPatientAppointments(patient.id);
    console.log('Cancelled Appointments Count:', cancelledCount);

    console.log('\n--- CLEANUP & DELETE ---');
    await deleteAppointment(appt.id);
    console.log('Deleted Appointment');
    await deletePatient(patient.id);
    console.log('Deleted Patient');
    await deleteDoctor(doc.id);
    console.log('Deleted Doctor');

    console.log('\nAll tests executed successfully!');
  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

runTests();