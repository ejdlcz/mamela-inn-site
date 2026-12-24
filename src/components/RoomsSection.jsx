import { formatPHP } from '../utils/dateHelpers.js';

export default function RoomsSection({ rooms, status, onSelect }) {
  return (
    <section id="rooms">
      <h2>Rooms</h2>
      {status === 'loading' && <p>Loading rooms…</p>}
      {status === 'error' && <p role="alert">Rooms could not be loaded. Refresh the page or contact us to book.</p>}
      {status === 'ready' && !rooms.length && <p>No rooms are listed yet. Contact us to book.</p>}
      <div className="rooms">
        {rooms.map((r) => (
          <article key={r.id} className="room">
            {r.imageUrl ? <img src={r.imageUrl} alt={r.name} loading="lazy" /> : <div className="window" />}
            <h3>{r.name}</h3>
            <p>{r.description}</p>
            <p><strong>{formatPHP(r.pricePerNight)}</strong> per night, up to {r.maxGuests} guests</p>
            <ul className="tags">{r.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
            <button className="button" onClick={() => onSelect(r.id)}>Select Room</button>
          </article>
        ))}
      </div>
    </section>
  );
}
