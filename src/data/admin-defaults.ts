import type { AdminState } from '@app-types/admin';

export const ADMIN_STORAGE_KEY = 'dra_nailin_admin_demo_v2';

export const DEFAULT_ADMIN_STATE: AdminState = {
  weeklySchedule: [
    { id: 'monday', label: 'Lunes', isActive: true, slots: ['09:00', '10:30', '16:00', '17:00'] },
    { id: 'tuesday', label: 'Martes', isActive: true, slots: ['09:00', '10:30', '18:00'] },
    { id: 'wednesday', label: 'Miércoles', isActive: true, slots: ['16:00', '17:00', '18:00'] },
    { id: 'thursday', label: 'Jueves', isActive: true, slots: ['09:00', '10:30', '16:00'] },
    { id: 'friday', label: 'Viernes', isActive: true, slots: ['09:00', '10:30'] },
    { id: 'saturday', label: 'Sábado', isActive: false, slots: ['10:00', '11:00'] },
    { id: 'sunday', label: 'Domingo', isActive: false, slots: ['10:00', '11:00'] },
  ],
  blockedDates: [
    { date: '2026-12-31', reason: 'Cierre de fin de año' },
    { date: '2027-01-01', reason: 'Feriado nacional' },
  ],
  appointments: [
    {
      id: 'CITA-4821',
      patient: 'Lucía Fernández',
      phone: '987654321',
      modality: 'Teleconsulta',
      price: 80,
      date: '2026-12-28',
      time: '09:00',
      status: 'pending_payment',
    },
    {
      id: 'CITA-4822',
      patient: 'Carlos Mendoza',
      phone: '954123654',
      modality: 'Teleconsulta',
      price: 80,
      date: '2026-12-28',
      time: '10:30',
      status: 'confirmed',
    },
    {
      id: 'CITA-4823',
      patient: 'Andrea Quispe',
      phone: '998112233',
      modality: 'A domicilio (Miraflores)',
      price: 150,
      date: '2026-12-29',
      time: '16:00',
      status: 'pending_payment',
    },
  ],
};
