import type { ModalidadId } from '@app-types/site';

export interface ReservationMessageInput {
  modality: ModalidadId;
  name: string;
  code: string;
  date: string;
  time: string;
  district: string;
}

export function generateReservationCode(): string {
  return `CITA-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function isValidPeruvianPhone(phone: string): boolean {
  return /^9\d{8}$/.test(phone);
}

export function buildReservationSummary(input: ReservationMessageInput): string {
  if (input.modality === 'teleconsulta') {
    return `Teleconsulta • ${input.date}, ${input.time} • S/ 80`;
  }
  return `A domicilio • ${input.district || 'Lima'} • S/ 150`;
}

export function buildWhatsAppMessage(input: ReservationMessageInput): string {
  if (input.modality === 'teleconsulta') {
    return `Hola Dra. Nailin, soy ${input.name}. Acabo de generar la pre-reserva ${input.code} para una Teleconsulta virtual el ${input.date} a las ${input.time}. Adjunto mi comprobante de pago.`;
  }
  return `Hola Dra. Nailin, soy ${input.name}. Acabo de generar la pre-reserva ${input.code} para una consulta a domicilio en ${input.district || 'Lima'}. ¿Qué disponibilidad tiene para coordinar?`;
}

export function buildWhatsAppUrl(
  phoneParts: readonly string[],
  message: string,
): string {
  const targetPhone = phoneParts.join('');
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}
