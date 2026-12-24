// Dates stay as "YYYY-MM-DD" strings; math is done in UTC to avoid timezone shifts.
const toUTC = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
const DAY = 86400000;

export const todayISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila' }).format(new Date());
export const addDays = (iso, n) => new Date(toUTC(iso) + n * DAY).toISOString().slice(0, 10);
export const nightCount = (a, b) => (a && b ? Math.max(0, Math.round((toUTC(b) - toUTC(a)) / DAY)) : 0);
export const overlaps = (a, b, r) => a < r.checkOut && b > r.checkIn;
export const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone: 'UTC' }).format(toUTC(iso));
export const formatPHP = (n) => new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(n);
