import { site } from '../config/siteConfig.js';

export default function LocationSection() {
  return (
    <section id="location">
      <h2>Location</h2>
      <div className="split">
        <div>
          <p><strong>{site.address}</strong></p>
          <h3>Nearby</h3>
          <ul>{site.landmarks.map((l) => <li key={l}>{l}</li>)}</ul>
          <h3>Check-in and check-out</h3>
          <p>Check-in from {site.checkIn}. Check-out by {site.checkOut}. Please bring a valid ID.</p>
        </div>
        <div className="map">
          <iframe title="Map to Mamela's Inn" src={site.mapEmbedUrl} width="600" height="360" />
          {/* Phones show this card instead of the embedded map. */}
          <div className="map-card">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg>
            <p>{site.address}</p>
          </div>
          <a className="button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </div>
      </div>
    </section>
  );
}
