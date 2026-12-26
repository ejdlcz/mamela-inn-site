import { useState } from 'react';
import { todayISO, addDays, overlaps } from '../utils/dateHelpers.js';

// Shows only which nights are taken. No guest or booking details.
export default function AvailabilityCalendar({ booked, checkIn, checkOut, onPick }) {
  const today = todayISO();
  const [month, setMonth] = useState(today.slice(0, 7));
  const [year, m] = month.split('-').map(Number);
  const offset = new Date(Date.UTC(year, m - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(year, m, 0)).getUTCDate();
  const move = (n) => setMonth(new Date(Date.UTC(year, m - 1 + n, 1)).toISOString().slice(0, 7));
  const title = new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(year, m - 1, 1));
  const isFull = (d) => booked.some((r) => d >= r.checkIn && d < r.checkOut);
  const canEnd = (d) => checkIn && !checkOut && d > checkIn && !booked.some((r) => overlaps(checkIn, d, r));

  const pick = (d) => (canEnd(d) ? onPick(checkIn, d) : onPick(d, ''));

  return (
    <div className="calendar">
      <div className="cal-head">
        <button type="button" aria-label="Previous month" disabled={month <= today.slice(0, 7)} onClick={() => move(-1)}>‹</button>
        <strong aria-live="polite">{title}</strong>
        <button type="button" aria-label="Next month" onClick={() => move(1)}>›</button>
      </div>
      <div className="cal-grid">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d}>{d}</span>)}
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
      <p className="legend"><i className="full" /> Full <i className="picked" /> Your dates</p>
      <p className="muted">{!checkIn || checkOut ? 'Tap your check-in date.' : 'Now tap your check-out date.'}</p>
    </div>
  );
}
