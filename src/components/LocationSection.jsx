import { site } from '../config/siteConfig.js';

export default function LocationSection() {
  return (
    <section id="location" className="band">
      <div className="location-head">
        <p className="script">Find us</p>
        <h2>Location</h2>
        <p>{site.address}</p>
      </div>
      <div className="location-grid">
        <div className="location-cards">
          <div className="location-card">
            <h3>Nearby</h3>
            <ul>{site.landmarks.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
          <div className="location-card">
            <h3>Check-in and check-out</h3>
            <dl>
              <div><dt>Check-in from</dt><dd>{site.checkIn}</dd></div>
              <div><dt>Check-out by</dt><dd>{site.checkOut}</dd></div>
            </dl>
            <p className="muted">Please bring a valid ID.</p>
          </div>
        </div>
        <div className="map">
          <iframe title="Map to Mamela's Inn" src={site.mapEmbedUrl} width="600" height="360" />
          <a className="button" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.name}, ${site.address}`)}`} target="_blank" rel="noreferrer">Open in Google Maps</a>
        </div>
      </div>
    </section>
  );
}
