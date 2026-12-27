export type AppointmentStatus = 'pending_payment' | 'confirmed' | 'cancelled';

export interface WeeklyDaySchedule {
  id: string;
  label: string;
  isActive: boolean;
  slots: string[];
}

export interface BlockedDate {
  date: string;
  reason: string;
}

export interface AdminAppointment {
  id: string;
  patient: string;
  phone: string;
  modality: string;
  price: number;
  date: string;
  time: string;
  status: AppointmentStatus;
}

export interface AdminState {
  weeklySchedule: WeeklyDaySchedule[];
  blockedDates: BlockedDate[];
  appointments: AdminAppointment[];
}
