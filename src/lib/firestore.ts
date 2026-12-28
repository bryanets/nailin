import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from '@lib/firebase';
import { DEFAULT_ADMIN_STATE } from '@data/admin-defaults';
import type {
  AdminAppointment,
  AdminState,
  BlockedDate,
  WeeklyDaySchedule,
} from '@app-types/admin';
import type { Paciente } from '@app-types/patients';

const DAY_ORDER = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

const sortDays = (days: WeeklyDaySchedule[]): WeeklyDaySchedule[] =>
  [...days].sort((a, b) => DAY_ORDER.indexOf(a.id) - DAY_ORDER.indexOf(b.id));

const cloneDefaultDays = (): WeeklyDaySchedule[] =>
  JSON.parse(JSON.stringify(DEFAULT_ADMIN_STATE.weeklySchedule)) as WeeklyDaySchedule[];

export async function loadPublicAvailability(): Promise<{
  weeklySchedule: WeeklyDaySchedule[];
  blockedDates: BlockedDate[];
}> {
  const [availSnap, blockedSnap] = await Promise.all([
    getDocs(collection(db, 'availability_config')),
    getDocs(collection(db, 'blocked_dates')),
  ]);

  const weeklySchedule = availSnap.empty
    ? cloneDefaultDays()
    : sortDays(availSnap.docs.map((d) => d.data() as WeeklyDaySchedule));

  const blockedDates = blockedSnap.docs
    .map((d) => d.data() as BlockedDate)
    .sort((a, b) => a.date.localeCompare(b.date));

  return { weeklySchedule, blockedDates };
}

export async function loadAdminStateFromFirestore(): Promise<AdminState> {
  const [{ weeklySchedule, blockedDates }, apptSnap] = await Promise.all([
    loadPublicAvailability(),
    getDocs(collection(db, 'appointments')),
  ]);

  const appointments = apptSnap.docs
    .map((d) => d.data() as AdminAppointment)
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  return {
    weeklySchedule,
    blockedDates,
    appointments,
  };
}

export function subscribeAppointments(
  onChange: (appointments: AdminAppointment[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  return onSnapshot(
    collection(db, 'appointments'),
    (snap) => {
      const appointments = snap.docs
        .map((d) => d.data() as AdminAppointment)
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
      onChange(appointments);
    },
    (err) => {
      onError?.(err);
    },
  );
}

export async function syncAdminStateToFirestore(
  next: AdminState,
  prev: AdminState,
): Promise<void> {
  const batch = writeBatch(db);
  let hasOps = false;

  const prevDayMap = new Map(prev.weeklySchedule.map((d) => [d.id, JSON.stringify(d)]));
  for (const day of next.weeklySchedule) {
    const cleanDay: WeeklyDaySchedule = {
      id: day.id,
      label: day.label,
      isActive: Boolean(day.isActive),
      slots: day.slots.slice(0, 24),
    };
    if (prevDayMap.get(day.id) !== JSON.stringify(cleanDay)) {
      batch.set(doc(db, 'availability_config', cleanDay.id), cleanDay);
      hasOps = true;
    }
  }

  const prevBlockedMap = new Map(prev.blockedDates.map((b) => [b.date, b.reason]));
  const nextBlockedDates = new Set(next.blockedDates.map((b) => b.date));
  for (const b of next.blockedDates) {
    const cleanBlocked: BlockedDate = {
      date: b.date,
      reason: b.reason.slice(0, 200),
    };
    if (prevBlockedMap.get(b.date) !== cleanBlocked.reason) {
      batch.set(doc(db, 'blocked_dates', cleanBlocked.date), cleanBlocked);
      hasOps = true;
    }
  }
  for (const prevDate of prevBlockedMap.keys()) {
    if (!nextBlockedDates.has(prevDate)) {
      batch.delete(doc(db, 'blocked_dates', prevDate));
      hasOps = true;
    }
  }

  const prevApptMap = new Map(prev.appointments.map((a) => [a.id, JSON.stringify(a)]));
  const nextApptIds = new Set(next.appointments.map((a) => a.id));
  for (const appt of next.appointments) {
    const cleanAppt: AdminAppointment = {
      id: appt.id,
      patient: appt.patient.trim().slice(0, 120),
      phone: appt.phone.trim().slice(0, 25),
      modality: appt.modality.trim().slice(0, 60),
      price: Number(appt.price),
      date: appt.date,
      time: appt.time,
      status: appt.status,
    };
    if (prevApptMap.get(appt.id) !== JSON.stringify(cleanAppt)) {
      batch.set(doc(db, 'appointments', cleanAppt.id), cleanAppt);
      hasOps = true;
    }
  }
  for (const prevId of prevApptMap.keys()) {
    if (!nextApptIds.has(prevId)) {
      batch.delete(doc(db, 'appointments', prevId));
      hasOps = true;
    }
  }

  if (hasOps) {
    await batch.commit();
  }
}

export async function createPublicAppointment(
  appt: AdminAppointment,
): Promise<void> {
  const cleanAppt: AdminAppointment = {
    id: appt.id,
    patient: appt.patient.trim().slice(0, 120),
    phone: appt.phone.trim().slice(0, 25),
    modality: appt.modality.trim().slice(0, 60),
    price: Number(appt.price),
    date: appt.date,
    time: appt.time,
    status: 'pending_payment',
  };
  await setDoc(doc(db, 'appointments', cleanAppt.id), cleanAppt);
}

export async function loadPatientsFromFirestore(): Promise<Paciente[]> {
  const snap = await getDocs(collection(db, 'pacientes'));
  return snap.docs
    .map((d) => d.data() as Paciente)
    .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

export function subscribePatients(
  onChange: (patients: Paciente[]) => void,
  onError?: (err: Error) => void,
): Unsubscribe {
  return onSnapshot(
    collection(db, 'pacientes'),
    (snap) => {
      const patients = snap.docs
        .map((d) => d.data() as Paciente)
        .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
      onChange(patients);
    },
    (err) => {
      onError?.(err);
    },
  );
}

export async function syncPatientsToFirestore(
  next: Paciente[],
  prev: Paciente[],
): Promise<void> {
  const batch = writeBatch(db);
  let hasOps = false;

  const prevMap = new Map(prev.map((p) => [p.id, JSON.stringify(p)]));
  const nextIds = new Set(next.map((p) => p.id));

  for (const p of next) {
    const cleanPatient: Paciente = {
      id: p.id,
      nombre: p.nombre.trim().slice(0, 120),
      edad: Math.trunc(Number(p.edad) || 0),
      dni: p.dni.trim().slice(0, 20),
      telefono: p.telefono.trim().slice(0, 25),
      correo: p.correo.trim().slice(0, 120),
      alergias: p.alergias.slice(0, 50),
      antecedentes: p.antecedentes.slice(0, 50),
      historial: p.historial.slice(0, 200),
    };
    if (prevMap.get(p.id) !== JSON.stringify(cleanPatient)) {
      batch.set(doc(db, 'pacientes', cleanPatient.id), cleanPatient);
      hasOps = true;
    }
  }

  for (const prevId of prevMap.keys()) {
    if (!nextIds.has(prevId)) {
      batch.delete(doc(db, 'pacientes', prevId));
      hasOps = true;
    }
  }

  if (hasOps) {
    await batch.commit();
  }
}

export { deleteDoc };
