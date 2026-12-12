export type LocalEvent = { id: number; title: string; date: string; time: string };

const utcDate = (key: string) => new Date(key + 'T00:00:00Z');
const calendarKey = (date: Date) => date.toISOString().slice(0, 10);

export function localDateKey(date: Date): string {
  return [String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-');
}

export function shiftDate(key: string, days: number): string {
  const date = utcDate(key);
  date.setUTCDate(date.getUTCDate() + days);
  return calendarKey(date);
}

export function daysInWeek(key: string): string[] {
  const monday = shiftDate(key, -((utcDate(key).getUTCDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, offset) => shiftDate(monday, offset));
}

export function makeEvent(id: number, title: string, date: string, time: string): LocalEvent | null {
  const cleaned = title.trim();
  if (!cleaned || cleaned.length > 120 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const parsed = utcDate(date);
  if (!Number.isFinite(parsed.getTime()) || calendarKey(parsed) !== date) return null;
  if (time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  return { id, title: cleaned, date, time };
}

// Move or update one existing event without adding a second copy.
export function replaceEvent(events: LocalEvent[], replacement: LocalEvent): LocalEvent[] {
  return events.map(event => event.id === replacement.id ? replacement : event);
}

export function eventsOn(events: LocalEvent[], day: string): LocalEvent[] {
  return events.filter(event => event.date === day)
    .sort((a, b) => a.time.localeCompare(b.time) || a.id - b.id);
}

const dayFormat = new Intl.DateTimeFormat('en', {
  timeZone: 'UTC', weekday: 'long', month: 'short', day: 'numeric'
});
export const formatDay = (key: string) => dayFormat.format(utcDate(key));
