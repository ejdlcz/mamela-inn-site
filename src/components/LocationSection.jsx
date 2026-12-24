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
        <iframe title="Map to Mamela's Inn" src={site.mapEmbedUrl} loading="lazy" />
      </div>
    </section>
  );
}
