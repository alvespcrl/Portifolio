export function courseProgress(start, end, now = new Date()) {
  const s = new Date(`${start}-01T00:00:00`).getTime();
  const e = new Date(`${end}-28T00:00:00`).getTime();
  const n = now.getTime();

  if (n >= e) return { percent: 100, state: 'done' };
  if (n <= s) return { percent: 0, state: 'upcoming' };
  return { percent: Math.round(((n - s) / (e - s)) * 100), state: 'ongoing' };
}

// Anos completos desde uma data AAAA-MM (ex.: início do curso técnico).
export function yearsSince(start, now = new Date()) {
  const s = new Date(`${start}-01T00:00:00`);
  const years = (now.getTime() - s.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
  return Math.max(0, Math.floor(years));
}

// Meses completos desde uma data AAAA-MM.
export function monthsSince(start, now = new Date()) {
  const [year, month] = start.split('-').map(Number);
  return Math.max(0, (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month));
}