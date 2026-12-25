import { site } from '../config/siteConfig.js';

export default function AmenitiesSection() {
  return (
    <>
      <section id="amenities" className="strip">
        <h2>Everything for an easy stay</h2>
        <ul className="icons">
          {site.amenities.map(([icon, label]) => (
            <li key={label}><span aria-hidden="true">{icon}</span>{label}</li>
          ))}
        </ul>
      </section>
      <section className="about band">
        <div className="collage">
          <figure className="photo"><img src="./images/about-coffee.jpg" alt="Kettle and coffee tray in a room" loading="lazy" /></figure>
          <figure className="photo"><img src="./images/about-bath.jpg" alt="Bathroom with shower" loading="lazy" /></figure>
        </div>
        <div>
          <h2>Hospitality that feels like home</h2>
          <p>{site.about}</p>
          <a className="button" href="#book">Reserve your room</a>
        </div>
      </section>
    </>
  );
}
