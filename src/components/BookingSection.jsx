import { useEffect, useState } from 'react';
import AvailabilityCalendar from './AvailabilityCalendar.jsx';
import { site } from '../config/siteConfig.js';
import { isDemo } from '../config/supabaseClient.js';
import { getBookedRanges, createBooking } from '../services/bookingService.js';
import { todayISO, nightCount, overlaps, formatDate, formatPHP } from '../utils/dateHelpers.js';

const empty = { checkIn: '', checkOut: '', guestsCount: 1, guestName: '', guestEmail: '', guestPhone: '', notes: '' };

export default function BookingSection({ rooms, roomId, onRoomChange }) {
  const [form, setForm] = useState(empty);
  const [booked, setBooked] = useState([]);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null);
  const [step, setStep] = useState(1); // Used on phones only; wide screens show both.

  const room = rooms.find((r) => r.id === roomId);
  const nights = nightCount(form.checkIn, form.checkOut);
  const subtotal = room ? room.pricePerNight * nights : 0;
  const total = nights && room ? subtotal + site.fees.reduce((s, f) => s + f.amount, 0) : 0;
  const clash = nights > 0 && booked.some((r) => overlaps(form.checkIn, form.checkOut, r));

  useEffect(() => {
    setBooked([]);
    setError('');
    if (!roomId) return;
    let current = true;
    getBookedRanges(roomId)
      .then((d) => current && setBooked(d))
      .catch(() => current && setError('Availability could not be checked. We will confirm your dates by phone or email.'));
    return () => { current = false; };
  }, [roomId, done]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (!room) return setError('Choose a room.');
    if (form.checkIn < todayISO() || !nights) return setError('Tap your check-in and check-out dates on the calendar.');
    if (clash) return setError('This room is taken on those dates. Choose other dates or another room.');
    if (Number(form.guestsCount) > room.maxGuests) return setError(`This room fits up to ${room.maxGuests} guests.`);
    if (!form.guestName.trim() || !form.guestPhone.trim()) return setError('Enter your name and phone number.');
    setSending(true);
    try {
      await createBooking({ ...form, roomId, guestsCount: Number(form.guestsCount), totalAmount: total });
      setDone({ ...form, room: room.name, total });
      setForm(empty);
      setStep(1);
    } catch (err) {
      console.error(err);
      setError('Your request was not saved. The dates may have just been taken. Try again or contact us.');
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <section id="book" className="band">
        <div className="confirm" role="status">
          <h2>Booking request received</h2>
          <p>Thank you, {done.guestName}. Your booking is <strong>pending</strong> until we confirm it.</p>
          <p>{done.room}, {formatDate(done.checkIn)} to {formatDate(done.checkOut)}. {site.showRates && `Total ${formatPHP(done.total)}.`}</p>
          <p>We will contact you at {done.guestEmail} or {done.guestPhone}.</p>
          {isDemo && <p><em>Demo mode: nothing was saved or sent.</em></p>}
          <button className="button" onClick={() => setDone(null)}>Make another booking</button>
        </div>
      </section>
    );
  }

  // Check the first step before showing the second.
  function next(e) {
    const inputs = e.currentTarget.form.querySelectorAll('[data-step="1"] input, [data-step="1"] select');
    if (![...inputs].every((i) => i.reportValidity())) return;
    if (!nights) return setError('Check-out must be after check-in.');
    if (clash) return setError('This room is taken on those dates.');
    setError('');
    setStep(2);
    e.currentTarget.form.scrollIntoView();
  }

  const field = (key, label, props) => (
    <label>{label}<input value={form[key]} onChange={set(key)} required {...props} /></label>
  );

  return (
    <section id="book" className="band">
      <div className="book-head">
        <h2>Book your stay</h2>
        {isDemo && <p className="notice">Demo mode: sample rooms, and bookings are not saved.</p>}
      </div>
      <form className={`booking on-${step}`} onSubmit={submit}
        onInvalid={(e) => { const part = e.target.closest('[data-step]'); if (part) setStep(Number(part.dataset.step)); }}>
        <div className="part" data-step="1">
          <h3>Your stay</h3>
          <label>Room
            <select value={roomId} onChange={(e) => onRoomChange(e.target.value)} required>
              <option value="">Choose a room</option>
              {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </label>
          {room ? (
            <AvailabilityCalendar booked={booked} checkIn={form.checkIn} checkOut={form.checkOut}
              onPick={(checkIn, checkOut) => setForm((f) => ({ ...f, checkIn, checkOut }))} />
          ) : <p className="notice">Choose a room to see which dates are full.</p>}
          <p className="chosen" aria-live="polite">
            Check-in <strong>{form.checkIn ? formatDate(form.checkIn) : 'not set'}</strong> · Check-out <strong>{form.checkOut ? formatDate(form.checkOut) : 'not set'}</strong>
          </p>
          <button type="button" className="button next" onClick={next}>Next: your details</button>
          {step === 1 && error && <p className="error phone-only" role="alert">{error}</p>}
        </div>
        <div className="part" data-step="2">
          <button type="button" className="back" onClick={() => setStep(1)}>‹ Back to your stay</button>
          <h3>Your details</h3>
          <div className="pair">
            {field('guestName', 'Full name', { autoComplete: 'name', maxLength: 100 })}
            {field('guestsCount', 'Guests', { type: 'number', min: 1, max: room?.maxGuests })}
          </div>
          <div className="pair">
            {field('guestEmail', 'Email', { type: 'email', autoComplete: 'email', maxLength: 150 })}
            {field('guestPhone', 'Phone', { type: 'tel', autoComplete: 'tel', maxLength: 30 })}
          </div>
          <label>Special requests (optional)
            <textarea rows="2" maxLength="500" value={form.notes} onChange={set('notes')} />
          </label>
          <div className="summary" aria-live="polite">
          {site.showRates && total ? (
            <dl>
              <div><dt>{formatPHP(room.pricePerNight)} × {nights} night{nights > 1 && 's'}</dt><dd>{formatPHP(subtotal)}</dd></div>
              {site.fees.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{formatPHP(f.amount)}</dd></div>)}
              <div className="total"><dt>Total</dt><dd>{formatPHP(total)}</dd></div>
            </dl>
          ) : <p>{site.showRates ? 'Choose a room and dates to see your total.' : 'We will confirm the rate when we contact you.'}</p>}
          {(error || clash) && <p className="error" role="alert">{error || 'This room is taken on those dates.'}</p>}
          {/* TODO Cloudflare Turnstile: render the widget here. Its token must be verified
              server-side (e.g. an Edge Function that does the insert), or bots can skip it. */}
          <button className="button" disabled={sending || clash}>{sending ? 'Sending…' : 'Request booking'}</button>
        </div>
        </div>
      </form>
    </section>
  );
}
