import { site } from '../config/siteConfig.js';

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="band">
      <h2>Amenities</h2>
      <ul className="icons">
        {site.amenities.map(([icon, label]) => (
          <li key={label}><span aria-hidden="true">{icon}</span>{label}</li>
        ))}
      </ul>
      <h3>Our story</h3>
      <p className="measure">{site.about}</p>
    </section>
  );
}
