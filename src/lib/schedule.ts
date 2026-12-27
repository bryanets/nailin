export function timeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(totalMinutes: number): string {
  const h = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const m = String(totalMinutes % 60).padStart(2, '0');
  return `${h}:${m}`;
}

export function computeRangeSlots(
  startStr: string,
  endStr: string,
  duration: number,
  buffer: number,
): string[] {
  if (!startStr || !endStr || duration < 10) return [];
  const startMin = timeToMinutes(startStr);
  const endMin = timeToMinutes(endStr);
  const step = duration + buffer;
  if (startMin + duration > endMin || step <= 0) return [];

  const slots: string[] = [];
  for (let t = startMin; t + duration <= endMin; t += step) {
    slots.push(minutesToTime(t));
  }
  return slots;
}
