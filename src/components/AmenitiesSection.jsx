import { site } from '../config/siteConfig.js';

const icons = {
  wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01',
  parking: 'M4 4h16v16H4zM9 17V7h4a3 3 0 0 1 0 6H9',
  aircon: 'M12 2v20M4 7l16 10M20 7L4 17M9 3l3 3 3-3M9 21l3-3 3 3',
  shower: 'M4 21V6a3 3 0 0 1 6 0v1M6 11a4 4 0 0 1 8 0zM8 14v1M11 16v1M14 14v1',
  tv: 'M3 7h18v12H3zM8 3l4 4 4-4',
  breakfast: 'M4 3v7a2 2 0 0 0 4 0V3M6 3v18M18 21V3c-3 2-4 6-4 10h4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  coffee: 'M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1a3 3 0 0 1 0 6h-1M8 3v3M12 3v3',
};

export default function AmenitiesSection() {
  return (
    <>
      <section id="amenities" className="strip">
        <h2>Everything for an easy stay</h2>
        <ul className="icons">
          {site.amenities.map(([icon, label]) => (
            <li key={label}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} /></svg>{label}</li>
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
