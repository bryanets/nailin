import type { AdminState } from '@app-types/admin';

export const ADMIN_STORAGE_KEY = 'dra_nailin_admin_v1';

// Las fechas bloqueadas y citas programadas se gestionan desde Firebase Firestore.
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
  blockedDates: [],
  appointments: [],
};
