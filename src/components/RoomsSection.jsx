import { formatPHP } from '../utils/dateHelpers.js';
import { site } from '../config/siteConfig.js';

function RoomPhoto({ room }) {
  const match = Object.keys(site.roomImages).find((k) => room.name.toLowerCase().includes(k));
  const src = room.imageUrl || site.roomImages[match];
  return (
    <figure className="photo">
      <span className="missing">Photo coming soon</span>
      {src && <img src={src} alt={room.name} loading="lazy" onError={(e) => e.currentTarget.remove()} />}
    </figure>
  );
}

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
            <RoomPhoto room={r} />
            <div className="room-info">
              <h3>{r.name}</h3>
              {site.showRates && <p className="price">{formatPHP(r.pricePerNight)} <small>per night</small></p>}
              <p>{r.description}</p>
              <p className="muted">Up to {r.maxGuests} guests</p>
              <ul className="tags">{r.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
              <button className="button" onClick={() => onSelect(r.id)}>Select Room</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
