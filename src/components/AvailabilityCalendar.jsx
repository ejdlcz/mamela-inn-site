import { useState } from 'react';
import { todayISO, addDays, overlaps } from '../utils/dateHelpers.js';

const monthStart = (month, n) => {
  const [y, m] = month.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};
const title = (month) =>
  new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${month}-01T00:00:00Z`));

// Two months side by side (one on phones). Shows only which nights are taken.
export default function AvailabilityCalendar({ booked, checkIn, checkOut, onPick }) {
  const today = todayISO();
  const [first, setFirst] = useState((checkIn || today).slice(0, 7));
  const isFull = (d) => booked.some((r) => d >= r.checkIn && d < r.checkOut);
  const canEnd = (d) => checkIn && !checkOut && d > checkIn && !booked.some((r) => overlaps(checkIn, d, r));
  const pick = (d) => (canEnd(d) ? onPick(checkIn, d) : onPick(d, ''));

  return (
    <div className="rcal">
      {[0, 1].map((k) => {
        const month = monthStart(first, k);
        const [y, m] = month.split('-').map(Number);
        const offset = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
        const length = new Date(Date.UTC(y, m, 0)).getUTCDate();
        return (
          <div className="rcal-month" key={month}>
            <div className="rcal-head">
              <button type="button" aria-label="Previous month" disabled={first <= today.slice(0, 7)} onClick={() => setFirst(monthStart(first, -1))}>←</button>
              <strong aria-live="polite">{title(month)}</strong>
              <button type="button" aria-label="Next month" onClick={() => setFirst(monthStart(first, 1))}>→</button>
            </div>
            <div className="rcal-grid">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <span key={d}>{d}</span>)}
              {Array.from({ length: offset }, (_, i) => <span key={`blank${i}`} />)}
              {Array.from({ length }, (_, i) => {
                const d = addDays(`${month}-01`, i);
                const full = d >= today && isFull(d);
                const selected = d === checkIn || d === checkOut;
                const inStay = checkOut && d > checkIn && d < checkOut;
                return (
                  <button type="button" key={d}
                    className={selected ? 'picked' : inStay ? 'between' : full ? 'full' : ''}
                    disabled={d < today || (full && !canEnd(d))}
                    aria-pressed={selected}
                    aria-label={full ? `${d}, fully booked` : d}
                    onClick={() => pick(d)}>{i + 1}</button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
